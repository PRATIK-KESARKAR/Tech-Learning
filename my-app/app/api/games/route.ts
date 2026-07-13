import { NextResponse } from "next/server";
import { db } from "../../../configs/dbConnect";
import { Games } from "../../../configs/dbSchema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Query the Games table using Drizzle ORM
    const games = await db
      .select({
        game_id: Games.game_id,
        topic: Games.topic,
        timeStarted: Games.timeStarted,
        timeEnded: Games.timeEnded,
        gameType: Games.gameType,
      })
      .from(Games)
      .where(eq(Games.creator_email, email))
      .limit(limit)
      .orderBy(desc(Games.timeStarted));

    return NextResponse.json(games);
  } catch (error) {
    console.error("Error fetching games:", error);
    return NextResponse.json({ error: "Failed to fetch games" }, { status: 500 });
  }
}
