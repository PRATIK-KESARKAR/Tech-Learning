// app/actions/getGameHistory.ts
"use client";

import { useUser } from "@clerk/clerk-react";
import { db } from "../../configs/dbConnect";
import { Games } from "../../configs/dbSchema";
import { desc, eq } from "drizzle-orm";

export const getGameHistory = async (limit: number) => {

    const {user} = useUser();
    const userEmail = user.emailAddresses[0].emailAddress;
  try {
    const gamesData = await db
      .select()
      .from(Games)
      .where(eq(Games.creator_email, userEmail))
      .limit(limit)
      .orderBy(desc(Games.timeStarted));

    return gamesData;
  } catch (error) {
    console.error("Failed to fetch game history:", error);
    return [];
  }
};
