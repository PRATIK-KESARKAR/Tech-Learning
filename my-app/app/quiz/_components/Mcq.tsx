"use client"

import React from 'react';
import { Games, Questions } from "../../../configs/dbSchema";

import { InferSelectModel } from "drizzle-orm";
import { Card, CardDescription, CardHeader, CardTitle } from '../../../components/ui/card.tsx';
import Link from 'next/link';
import { BarChart, ChevronRight, Loader2, Timer } from 'lucide-react';
import { Button, buttonVariants } from '../../../components/ui/button.tsx';
import { checkAnswerSchema, endGameSchema } from "../../../schemas/questions.ts";
import stringSimilarity from "string-similarity";
import { db } from '../../../configs/dbConnect.jsx';
import { eq } from "drizzle-orm"; // For "WHERE" clause
import { cn, formatTimeDelta } from '../../../lib/utils.ts';
import { differenceInSeconds } from 'date-fns';
import MCQCounter from './MCQCounter.tsx';
import { toast } from 'sonner';

// Infer types for the Game and Question tables from Drizzle schema
type Game = InferSelectModel<typeof Games>;
type Question = InferSelectModel<typeof Questions> & {
  isCorrect?: boolean | null; // Explicitly allow null values
  userAnswer?: string | null;
  percentageCorrect?: number | null;
};


// Define the Props type for MCQ component
type Props = {
  game: {
    game_id: string;
    creator_email: string;
    timeStarted: Date;
    topic: string;
    timeEnded?: Date;
    gameType: "mcq" | "open_ended";
    questions: Array<Pick<Question, "question_id" | "options" | "question" | "userAnswer" | "isCorrect" | "percentageCorrect">>;
  };
};

const Mcq = ({ game }: Props) => {
  const [questionIndex, setQuestionIndex] = React.useState(0);
  const [hasEnded, setHasEnded] = React.useState(false);
  const [isChecking, setIsChecking] = React.useState(false);
  const [stats, setStats] = React.useState({ correct_answers: 0, wrong_answers: 0 });
  const [selectedChoice, setSelectedChoice] = React.useState<number | null>(null); // Set default to null
  const [now, setNow] = React.useState(new Date());

  const currentQuestion = React.useMemo(() => game.questions[questionIndex], [questionIndex, game.questions]);

  const options = React.useMemo(() => {
    if (!currentQuestion || !currentQuestion.options) return [];
    if (Array.isArray(currentQuestion.options)) return currentQuestion.options;
    if (typeof currentQuestion.options === "string") {
      return currentQuestion.options.split(",").map((opt) => opt.trim());
    }
    console.warn("Options format is unexpected:", currentQuestion.options);
    return [];
  }, [currentQuestion]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (!hasEnded) setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, [hasEnded]);

  const checkAnswer = async () => {
    setIsChecking(true);
    try {
      if (selectedChoice === null) {
        toast("Please select an option before proceeding");
        return;
      }

      const questionId = currentQuestion.question_id;
      const userInput = options[selectedChoice];

      const [question] = await db
        .select()
        .from(Questions)
        .where(eq(Questions.question_id, questionId));

      if (!question) throw new Error("Question not found");

      await db
        .update(Questions)
        .set({ userAnswer: userInput })
        .where(eq(Questions.question_id, questionId));

      if (question.questionType === "mcq") {
        const isCorrect =
          question.answer.toLowerCase().trim() === userInput.toLowerCase().trim();

        await db
          .update(Questions)
          .set({ isCorrect })
          .where(eq(Questions.question_id, questionId));

        setStats((stats) => ({
          ...stats,
          correct_answers: isCorrect ? stats.correct_answers + 1 : stats.correct_answers,
          wrong_answers: isCorrect ? stats.wrong_answers : stats.wrong_answers + 1,
        }));

        toast((isCorrect) ? "You got it right!" : "You got it wrong!");
      }
    } catch (error) {
      console.error("Error checking answer:", error);
      toast("Failed to check the answer.");
    } finally {
      setIsChecking(false);
    }
  };

  const endGame = async () => {
    try {
      const payload = endGameSchema.parse({ gameId: game.game_id });

      const [existingGame] = await db
        .select()
        .from(Games)
        .where(eq(Games.game_id, payload.gameId));

      if (!existingGame) {
        toast("Game not found.");
        return;
      }

      await db
        .update(Games)
        .set({ timeEnded: new Date() })
        .where(eq(Games.game_id, payload.gameId));

      setHasEnded(true);
      toast("The game has successfully ended.");
    } catch (error) {
      console.error("Error ending game:", error);
      toast("Failed to end the game.");
    }
  };

  const handleNext = React.useCallback(async () => {
    await checkAnswer();
    if (questionIndex === game.questions.length - 1) {
      await endGame();
      return;
    }
    setQuestionIndex((prevIndex) => prevIndex + 1);
    setSelectedChoice(null);
  }, [questionIndex, game.questions.length, selectedChoice]);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      if (key === "1") setSelectedChoice(0);
      else if (key === "2") setSelectedChoice(1);
      else if (key === "3") setSelectedChoice(2);
      else if (key === "4") setSelectedChoice(3);
      else if (key === "Enter") handleNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleNext]);
    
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
            <p>
              <span className="text-black">Topic</span> &nbsp;
              <span className="px-2 py-1 text-white rounded-lg bg-slate-800">
                {game.topic}
              </span>
            </p>
            <div className="flex self-start mt-3 text-black">
              <Timer className="mr-2" />
              {formatTimeDelta(differenceInSeconds(now, game.timeStarted))}
            </div>
          </div>
          <MCQCounter
            correct_answers={stats.correct_answers}
            wrong_answers={stats.wrong_answers}
          />
        </div>
        <Card className="w-full mt-4 shadow-lg">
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
          {options.map((option, index) => (
            <Button
              key={option}
              variant={selectedChoice === index ? "default" : "outline"}
              className="justify-start w-full py-8 mb-4 shadow-lg hover:scale-105 hover:shadow-lg hover:bg-blue-50"
              onClick={() => setSelectedChoice(index)}
            >
              <div className="flex items-center justify-start">
                <div className="p-2 px-3 mr-5 border rounded-md">{index + 1}</div>
                <div className="text-start">{option}</div>
              </div>
            </Button>
          ))}
          <Button
            variant="default"
            className="mt-2"
            size="lg"
            disabled={isChecking || (selectedChoice === null) || hasEnded}
            onClick={() => handleNext()}
          >
            {isChecking && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Next <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    );
    
}

export default Mcq;