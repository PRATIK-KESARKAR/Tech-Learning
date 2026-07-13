import { db } from "../../../../configs/dbConnect";
import { Games, Questions } from "../../../../configs/dbSchema";
import { quizCreationSchema } from "../../../../schemas/form/quiz";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm"; // Import 'eq' helper
import { z } from "zod";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: Request) {
  try {
    const id = uuidv4();
    const { user } = useUser();
    const userEmail = user?.emailAddresses[0]?.emailAddress;

    if (!userEmail) {
      return NextResponse.json(
        { error: "You must be logged in to create a game." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { topic, type, amount } = quizCreationSchema.parse(body);

    // Insert the game into the database
    const [game] = await db
      .insert(Games)
      .values({
        game_id:id,
        creator_email: userEmail,
        timeStarted: new Date(), // Use Date object
        topic,
        gameType: type,
        timeEnded: null, // Placeholder for end time
      })
      .returning({ game_id: Games.game_id });

    const { data } = await axios.post(
      `/quiz/api/questions`,
      { amount, topic, type }
    );

    if (type === "mcq") {
      const manyData = data.questions.map((question: any) => {
        const options = [
          question.option1,
          question.option2,
          question.option3,
          question.answer,
        ].sort(() => Math.random() - 0.5);

        return {
          question: question.question,
          answer: question.answer,
          options: JSON.stringify(options),
          game_id: game.game_id,
          questionType: "mcq",
        };
      });

      await db.insert(Questions).values(manyData);
    } else if (type === "open_ended") {
      const manyData = data.questions.map((question: any) => ({
        question: question.question,
        answer: question.answer,
        game_id: game.game_id,
        questionType: "open_ended",
      }));

      await db.insert(Questions).values(manyData);
    }

    return NextResponse.json({ gameId: game.game_id }, { status: 200 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { user } = useUser();
    const userEmail = user?.emailAddresses[0]?.emailAddress;

    if (!userEmail) {
      return NextResponse.json(
        { error: "You must be logged in to view a game." },
        { status: 401 }
      );
    }

    const url = new URL(req.url);
    const gameId = url.searchParams.get("gameId");

    if (!gameId) {
      return NextResponse.json(
        { error: "You must provide a game id." },
        { status: 400 }
      );
    }

    // Retrieve the game and its questions from the database
    const game = await db
      .select({
        game_id: Games.game_id,
        timeStarted: Games.timeStarted,
        topic: Games.topic,
        timeEnded: Games.timeEnded,
        gameType: Games.gameType,
        questions: Questions,
      })
      .from(Games)
      .where(eq(Games.game_id, (gameId)))
      .leftJoin(Questions, eq(Questions.game_id, Games.game_id));

    if (!game.length) {
      return NextResponse.json(
        { error: "Game not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ game }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
