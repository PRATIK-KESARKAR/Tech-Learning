"use client";

import React, { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { redirect, useRouter } from "next/navigation";

import {
  Form,
  FormField,
  FormControl,
  FormItem,
  FormLabel,
  FormDescription,
  FormMessage,
} from "../../../../components/ui/form.tsx";
import { Button } from "../../../../components/ui/button.tsx";
import { Input } from "../../../../components/ui/input.tsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../../components/ui/card.tsx";
import LoadingQuestions from "../../../quiz/_components/LoadingQuestions.tsx";
import { BookOpen, CopyCheck, Loader2 } from "lucide-react";
import { Separator } from "../../../../components/ui/separator.tsx";
import { quizCreationSchema } from "../../../../schemas/form/quiz";
import { useToast } from "../../../../components/ui/use-toast.ts";
import { db } from "../../../../configs/dbConnect.jsx";
import { Games, Questions, Topiccount } from "../../../../configs/dbSchema.jsx";
import { useUser } from "@clerk/clerk-react";
import { v4 as uuidv4 } from "uuid";
import { strict_output } from "../../../../lib/llm.ts";
import { eq } from "drizzle-orm";

type Props = {
  topic: string;
};

type Input = z.infer<typeof quizCreationSchema>;

const QuizCreation = ({ topic: topicParam }: Props) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [finishedLoading, setFinishedLoading] = useState(false);
  const [gameId, setGameId] = useState<string | null>(null);
  const { toast } = useToast();
  const { user } = useUser();

  useEffect(() => {
    const generatedId = uuidv4();
    setGameId(generatedId);
  }, []);

  const form = useForm<Input>({
    resolver: zodResolver(quizCreationSchema),
    defaultValues: {
      topic: "",
      type: "mcq",
      amount: 3,
    },
  });

  useEffect(() => {
    form.reset({ topic: topicParam, type: "mcq", amount: 3 });
  }, [topicParam]);

  async function upsertTopicCount(topic: string) {
    if (!topic) return;
  
    try {
      // Fetch the existing topic count
      const existingTopic = await db
        .select()
        .from(Topiccount)
        .where(eq(Topiccount.topic, topic))
        .limit(1);
  
      if (existingTopic.length > 0) {
        
        await db
          .update(Topiccount)
          .set({ count: existingTopic[0].count + 1 })
          .where(eq(Topiccount.topic, topic));
      } else {
        
        await db.insert(Topiccount).values({
          id: crypto.randomUUID(),
          topic,
          count: 1,
        });
      }
    } catch (error) {
      console.error("Error upserting topic count:", error);
      throw new Error("Failed to update topic count");
    }
  }

  const onSubmit = async (data: Input) => {
    if (!gameId) return;
  
    try {
      if (!user) {
        return redirect("/");
      }
  
      setIsLoading(true);
      setShowLoader(true);
      const userEmail = user.emailAddresses[0]?.emailAddress;
  
      // Parse form input
      const { topic, type, amount } = quizCreationSchema.parse(data);
  
      // Insert game data
      await db.insert(Games).values({
        game_id: gameId,
        creator_email: userEmail,
        timeStarted: new Date(),
        topic,
        gameType: type,
        timeEnded: null,
      });

      await upsertTopicCount(topic);
  
      // Generate questions
      let questions;
      if (type === "open_ended") {
        questions = await strict_output(
          `You are a helpful AI that generates a random hard open-ended question about ${topic}. 
            Please generate ${amount} unique questions and answers.

            Follow these strict rules:
            1. Return ONLY a valid JSON array.
            2. Each JSON object must have:
              - "question" (a string, max 200 characters)
              - "answer" (a string, max 15 words)
            3. Do not include explanations or formatting.
            4. Ensure all fields are text and enclosed in double quotes.
            5. Avoid special characters, empty fields, or escape sequences.

            Example output:
            [
              {"question": "What is the capital of France?", "answer": "Paris"},
              {"question": "What is the speed of light in a vacuum?", "answer": "299,792,458 meters per second"}
            ] `,
          new Array(amount).fill(`Generate a unique open-ended question about ${topic}`
          ),
          {
            question: "question",
            answer: "answer with max length of 15 words",
          }
        );
      } else if (type === "mcq") {
        questions = await strict_output(
          `You are a helpful AI that generates unique MCQ questions about ${topic}. 
            Please generate ${amount} questions, each with:
            1. "question" (a string, max 200 characters)
            2. "answer" (the correct option, a string, max 15 words)
            3. "option1", "option2", "option3" (three unique incorrect options, strings, max 15 words each)

            Follow these strict rules:
            1. Return ONLY a valid JSON array.
            2. Ensure all fields are text, enclosed in double quotes.
            3. Each option must be unique, realistic, and non-empty.
            4. Avoid escape characters, special formatting, or empty arrays.

            Example output:
            [
              {
                "question": "Which data type is used to store characters in C?",
                "answer": "char",
                "option1": "int",
                "option2": "float",
                "option3": "string"
              },
              {
                "question": "What is the output of printf(\"%d\",sizeof(char));?",
                "answer": "1",
                "option1": "2",
                "option2": "4",
                "option3": "8"
              }
            ]`,
          new Array(amount).fill(`Generate a unique MCQ question about ${topic}`
          ),
          {
            question: "question",
            answer: "answer with max length of 15 words",
            option1: "option1 with max length of 15 words",
            option2: "option2 with max length of 15 words",
            option3: "option3 with max length of 15 words",
          }
        );
      }
  
      // Validate questions returned from strict_output
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("No questions generated. Check AI response.");
      }
  
      console.log("Generated Questions:", questions);
  
      // Prepare data for Questions table
      const manyData =
        type === "mcq"
          ? questions.map((q: any) => ({
              question_id: uuidv4(),
              question: q.question,
              answer: q.answer,
              options: JSON.stringify(
                [q.option1, q.option2, q.option3, q.answer].sort(
                  () => Math.random() - 0.5
                )
              ),
              game_id: gameId,
              questionType: "mcq",
            }))
          : questions.map((q: any) => ({
              question_id: uuidv4(),
              question: q.question,
              answer: q.answer,
              game_id: gameId,
              questionType: "open_ended",
            }));
  
      // Validate data structure before inserting
      console.log("Inserting Questions Data:", manyData);
  
      if (manyData.length > 0) {
        await db.insert(Questions).values(manyData);
      } else {
        throw new Error("Prepared question data is empty.");
      }
  
      // Mark loading as finished
      setFinishedLoading(true);
  
      // Redirect to the appropriate quiz page
      setTimeout(() => {
        const type = form.getValues("type");
        router.push(
          type === "mcq"
            ? `/quiz/play/mcq/${gameId}`
            : `/quiz/play/open-ended/${gameId}`
        );
      }, 2000);
    } catch (error) {
      console.error("Error submitting quiz data:", error);
      toast({
        title: "Error",
        description: error.message || "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setShowLoader(false);
    }
  };
  

  if (showLoader) {
    return <LoadingQuestions finished={finishedLoading} />;
  }

  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 shadow-lg hover:scale-105">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Quiz Creation</CardTitle>
          <CardDescription>Choose a topic</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter a topic" {...field} />
                    </FormControl>
                    <FormDescription>
                      Provide the topic for your quiz.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Questions</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter number of questions"
                        min={1}
                        max={10}
                        value={field.value || ""} // Ensure the value is not undefined
                        onChange={(e) => field.onChange(Number(e.target.value) || "")}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-4">
                {form.watch("type") && (
                  <>
                    <Button
                      type="button"
                      variant={form.watch("type") === "mcq" ? "default" : "outline"}
                      onClick={() => form.setValue("type", "mcq")}
                    >
                      <CopyCheck className="mr-2" /> Multiple Choice
                    </Button>

                    <Button
                      type="button"
                      variant={form.watch("type") === "open_ended" ? "default" : "outline"}
                      onClick={() => form.setValue("type", "open_ended")}
                    >
                      <BookOpen className="mr-2" /> Open Ended
                    </Button>
                  </>
                )}
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Submit"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizCreation;
