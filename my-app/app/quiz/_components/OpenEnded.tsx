"use client";
import { cn, formatTimeDelta } from "../../../lib/utils.ts";
import { differenceInSeconds } from "date-fns";
import { BarChart, ChevronRight, Loader2, Timer } from "lucide-react";
import React from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card.tsx";
import { Button, buttonVariants } from "../../../components/ui/button.tsx";
import OpenEndedPercentage from "../_components/OpenEndedPercenage.tsx";
import BlankAnswerInput from "../_components/BlankAnswerInput";
import { toast } from "sonner";
import Link from "next/link";
import { db } from "../../../configs/dbConnect";
import { eq, InferSelectModel } from "drizzle-orm"; // For "WHERE" clause
import stringSimilarity from "string-similarity";
import { Games, Questions } from "../../../configs/dbSchema"; // Drizzle schema

type Question = InferSelectModel<typeof Questions>;

type Props = {
  game: {
    game_id: string;
    creator_email: string;
    timeStarted: Date;
    topic: string;
    timeEnded?: Date;
    gameType: "mcq" | "open_ended";
    questions: Array<
      Pick<
        Question,
        | "question_id"
        | "question"
        | "answer"
        | "userAnswer"
        | "isCorrect"
        | "percentageCorrect"
      >
    >;
  };
};

const OpenEnded = ({ game }: Props) => {
  const [hasEnded, setHasEnded] = React.useState(false);
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [blankAnswer, setBlankAnswer] = React.useState(""); // Input field state
  const [averagePercentage, setAveragePercentage] = React.useState(0);
  const currentQuestion = React.useMemo(() => {
    return game.questions[questionIndex];
  }, [questionIndex, game.questions]);

  const [now, setNow] = React.useState(new Date());

  React.useEffect(() => {
    if (!hasEnded) {
      const interval = setInterval(() => {
        setNow(new Date());
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [hasEnded]);

  const handleNext = React.useCallback(async () => {
    if (blankAnswer.trim() === "") {
      // Prevent progression if blank answer is empty
      alert("Please provide an answer before proceeding");
      return;
    }
  
    try {
      const userInput = blankAnswer.trim();
      const correctAnswer = currentQuestion.answer.trim();
  
      const [question] = await db
        .select()
        .from(Questions)
        .where(eq(Questions.question_id, currentQuestion.question_id));
  
      if (!question) throw new Error("Question not found");
  
      let percentageSimilar = 0;
  
      // Check if the user's input exactly matches the correct answer
      if (userInput.toLowerCase() === correctAnswer.toLowerCase()) {
        percentageSimilar = 100;
        alert("Your answer is 100% correct!");
      } else {
        // Calculate similarity percentage if not an exact match
        percentageSimilar = stringSimilarity.compareTwoStrings(
          correctAnswer.toLowerCase(),
          userInput.toLowerCase()
        );
        percentageSimilar = Math.round(percentageSimilar * 100);
        alert(`Your answer is ${percentageSimilar}% similar to the correct answer`);
      }
  
      // Update percentageCorrect in the database

      await db
        .update(Questions)
        .set({ userAnswer: userInput })
        .where(eq(Questions.question_id, question.question_id));

      await db
        .update(Questions)
        .set({ percentageCorrect: percentageSimilar })
        .where(eq(Questions.question_id, question.question_id));
  
      setAveragePercentage((prev) => {
        return (prev * questionIndex + percentageSimilar) / (questionIndex + 1);
      });
  
      if (questionIndex === game.questions.length - 1) {
        // End game when all questions are answered
        await db
          .update(Games)
          .set({ timeEnded: new Date() })
          .where(eq(Games.game_id, game.game_id));
  
        setHasEnded(true);
        return;
      }
  
      // Move to the next question and clear the input field
      setQuestionIndex((prev) => prev + 1);
      setBlankAnswer(""); // Clear input field
    } catch (error) {
      console.error("Error checking answer:", error);
      toast.error("Failed to check the answer.");
    }
  }, [
    blankAnswer,
    questionIndex,
    toast,
    game.game_id,
    game.questions.length,
    currentQuestion,
  ]);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" && blankAnswer.trim()) {
        handleNext();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleNext, blankAnswer]);

  if (hasEnded) {
    return (
      <div className="absolute flex flex-col justify-center -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
        <div className="px-4 py-2 mt-2 font-semibold text-white bg-green-500 rounded-md whitespace-nowrap">
          You Completed in{" "}
          {formatTimeDelta(differenceInSeconds(now, game.timeStarted))}
        </div>
        <Link
          href={`/quiz/statistics/${game.game_id}`}
          className={cn(buttonVariants({ size: "lg" }), "mt-2")}
        >
          View Statistics
          <BarChart className="w-4 h-4 ml-2" />
        </Link>
      </div>
    );
  }

  return (
    <div className="absolute -translate-x-1/2 -translate-y-1/2 md:w-[80vw] max-w-4xl w-[90vw] top-1/2 left-1/2">
      <div className="flex flex-row justify-between">
        <div className="flex flex-col">
          {/* topic */}
          <p>
            <span className="text-slate-400">Topic</span> &nbsp;
            <span className="px-2 py-1 text-white rounded-lg bg-slate-800">
              {game.topic}
            </span>
          </p>
          <div className="flex self-start mt-3 text-slate-400">
            <Timer className="mr-2" />
            {formatTimeDelta(differenceInSeconds(now, game.timeStarted))}
          </div>
        </div>
        <OpenEndedPercentage percentage={averagePercentage} />
      </div>
      <Card className="w-full mt-4">
        <CardHeader className="flex flex-row items-center">
          <CardTitle className="mr-5 text-center divide-y divide-zinc-600/50">
            <div>{questionIndex + 1}</div>
            <div className="text-base text-slate-400">
              {game.questions.length}
            </div>
          </CardTitle>
          <CardDescription className="flex-grow text-lg">
            {currentQuestion?.question}
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="flex flex-col items-center justify-center w-full mt-4">
        <BlankAnswerInput
          setBlankAnswer={setBlankAnswer}
          answer={currentQuestion.answer}
        />
        <Button
          variant="outline"
          className="mt-4"
          disabled={!blankAnswer.trim()} // Disable when input is empty
          onClick={handleNext}
        >
          <ChevronRight className="w-4 h-4 mr-2" />
          Next
        </Button>
      </div>
    </div>
  );
};

export default OpenEnded;
