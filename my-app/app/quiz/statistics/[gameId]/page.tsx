import { buttonVariants } from "../../../../components/ui/button";
import { LucideLayoutDashboard } from "lucide-react";
import Link from "next/link";
import { db } from "../../../../configs/dbConnect"; // Drizzle connection
import { Games, Questions } from "../../../../configs/dbSchema"; // Schema
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import React from "react";
import ResultsCard from "../../_components/ResultsCard.tsx";
import AccuracyCard from "../../_components/AccuracyCard.tsx";
import TimeTakenCard from "../../_components/TimeTakenCard.tsx";
import QuestionsList from "../../_components/QuestionsList.tsx";

type Props = {
  params: {
    gameId: string;
  };
};

const Statistics = async ({ params: { gameId } }: Props) => {

  const result = await db
    .select({
      game_id: Games.game_id,
      gameType: Games.gameType,
      timeStarted: Games.timeStarted,
      timeEnded: Games.timeEnded,
      question_id: Questions.question_id,
      question: Questions.question,
      answer: Questions.answer,
      percentageCorrect: Questions.percentageCorrect,
      isCorrect: Questions.isCorrect,
      userAnswer: Questions.userAnswer,
      questionType: Questions.questionType,
    })
    .from(Games)
    .leftJoin(Questions, eq(Games.game_id, Questions.game_id))
    .where(eq(Games.game_id, gameId));

  // If no game or invalid gameId, redirect
  if (!result.length) {
    redirect("/");
  }

  // Transform the query result to match the structure
  const game = {
    game_id: result[0].game_id,
    gameType: result[0].gameType,
    timeStarted: result[0].timeStarted,
    timeEnded: result[0].timeEnded,
    questions: result
      .filter((row) => row.question_id) // Exclude null question rows
      .map((row) => ({
        question_id: row.question_id,
        question: row.question,
        answer: row.answer,
        percentageCorrect: row.percentageCorrect,
        isCorrect: row.isCorrect,
        userAnswer: row.userAnswer,
        questionType: row.questionType,
      })),
  };

  let accuracy: number = 0;

  if (game.gameType === "mcq") {
    const totalCorrect = game.questions.reduce((acc, question) => {
      return acc + (question.isCorrect ? 1 : 0);
    }, 0);
    accuracy = (totalCorrect / game.questions.length) * 100;
  } else if (game.gameType === "open_ended") {
    const totalPercentage = game.questions.reduce((acc, question) => {
      return acc + (question.percentageCorrect ?? 0);
    }, 0);
    accuracy = totalPercentage / game.questions.length;
  }

  accuracy = Math.round(accuracy * 100) / 100;

  return (
    <>
      <div className="p-8 mx-auto max-w-7xl">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Summary</h2>
          <div className="flex items-center space-x-2">
            <Link href="/quiz" className={buttonVariants()}>
              <LucideLayoutDashboard className="mr-2" />
              Back to Quiz Dashboard
            </Link>
          </div>
        </div>

        <div className="grid gap-4 mt-4 md:grid-cols-7">
          <ResultsCard accuracy={accuracy} />
          <AccuracyCard accuracy={accuracy} />
          <TimeTakenCard
            timeEnded={new Date(game.timeEnded ?? 0)}
            timeStarted={new Date(game.timeStarted ?? 0)}
          />
        </div>
        <QuestionsList questions={game.questions} />
      </div>
    </>
  );
};

export default Statistics;
