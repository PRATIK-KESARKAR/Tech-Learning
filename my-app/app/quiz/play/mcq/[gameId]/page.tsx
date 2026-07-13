import { redirect } from "next/navigation";
import { db } from "../../../../../configs/dbConnect"; // Your Drizzle database connection
import { Games, Questions } from "../../../../../configs/dbSchema"; // Tables schema
import { eq } from "drizzle-orm"; // For "WHERE" clause
import Mcq from "../../../_components/Mcq";

// Type for Game with Questions
type GameWithQuestions = {
  game_id: string;
  creator_email: string;
  timeStarted: Date;
  topic: string;
  timeEnded?: Date;
  gameType: "mcq" | "open_ended";
  questions: {
    question_id: string;
    question: string;
    options: string;
    userAnswer: string | null;
    isCorrect: boolean | null;
    percentageCorrect: number | null;
  }[];
};

// Function to fetch game data
const getGameData = async (gameId: string): Promise<GameWithQuestions | null> => {
  const gamesWithQuestions = await db
    .select({
      id: Games.game_id,
      creator_email: Games.creator_email,
      timeStarted: Games.timeStarted,
      topic: Games.topic,
      timeEnded: Games.timeEnded,
      gameType: Games.gameType,
      questionId: Questions.question_id,
      question: Questions.question,
      options: Questions.options,
      userAnswer: Questions.userAnswer,
      isCorrect: Questions.isCorrect,
      percentageCorrect: Questions.percentageCorrect,
    })
    .from(Games)
    .leftJoin(Questions, eq(Games.game_id, Questions.game_id))
    .where(eq(Games.game_id, gameId));

  if (!gamesWithQuestions.length || gamesWithQuestions[0].gameType === "open_ended") {
    return null; // Redirect will be handled outside
  }

  // Process data into the expected format
  return {
    game_id: gamesWithQuestions[0].id,
    creator_email: gamesWithQuestions[0].creator_email,
    timeStarted: gamesWithQuestions[0].timeStarted,
    topic: gamesWithQuestions[0].topic,
    timeEnded: gamesWithQuestions[0].timeEnded,
    gameType: gamesWithQuestions[0].gameType,
    questions: gamesWithQuestions
      .filter(row => row.questionId)
      .map(row => ({
        question_id: row.questionId,
        question: row.question,
        options: String(row.options), // Explicitly cast options to a string
        userAnswer: row.userAnswer as string, // Ensure userAnswer is a string
        isCorrect: row.isCorrect as boolean, // Ensure isCorrect is boolean
        percentageCorrect: row.percentageCorrect as number, // Ensure percentageCorrect is number
      })),
  };
};


// Page Component
export default async function GamePage({ params }: { params: { gameId: string } }) {
  const { gameId } = params;

  // Fetch the game data
  const gameData = await getGameData(gameId);

  // Redirect if no game data or if it's not MCQ type
  if (!gameData) {
    redirect("/quiz");
  }

  // Render the Mcq component with the game data
  return(
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-blue-100 flex items-center justify-center">
      <Mcq game={gameData} />
    </div>
  );
}
