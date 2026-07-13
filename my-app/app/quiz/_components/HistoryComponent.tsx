"use client";

import { db } from "../../../configs/dbConnect"; // Drizzle database connection
import { Games } from "../../../configs/dbSchema"; // Your Drizzle schema
import { eq, desc } from "drizzle-orm";
import { Clock, CopyCheck, Edit2 } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type Props = {
  limit: number;
  userEmail: string; // Pass the user's email as a prop
};

// Define the shape of fetched game data
type GameType = {
  game_id: string;
  topic: string;
  timeStarted: Date;
  timeEnded: Date | null;
  gameType: "mcq" | "open_ended";
};

const HistoryComponent = ({ limit, userEmail }: Props) => {
  const [games, setGames] = useState<GameType[]>([]); // State for storing games
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchGames = async () => {
      setLoading(true);

      try {
        // Fetch game data from a server-side API
        const response = await fetch(
          `/api/games?email=${userEmail}&limit=${limit}`
        );
        if (!response.ok) throw new Error("Failed to fetch games");

        const data: GameType[] = await response.json();
        setGames(data);
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [userEmail, limit]);


  if (!games.length)
    return (
      <p className="text-center text-gray-500 text-lg mt-4">
        No games found! Start a new game to see your history here.
      </p>
    );

  return (
    <div className="space-y-6 p-6 bg-gradient-to-r from-purple-200 to-blue-100 rounded-lg shadow-xl">
      <h2 className="text-2xl font-bold text-center text-slate-800 mb-4">
        Your Game History
      </h2>
      {games.map((game) => (
        <div
          className="flex items-center justify-between bg-white p-4 rounded-lg shadow hover:shadow-xl transition-shadow duration-300"
          key={game.game_id}
        >
          <div className="flex items-center space-x-4">
            {game.gameType === "mcq" ? (
              <div className="p-3 bg-green-100 rounded-full text-green-600">
                <CopyCheck className="w-6 h-6" />
              </div>
            ) : (
              <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                <Edit2 className="w-6 h-6" />
              </div>
            )}
            <div className="space-y-1">
              <Link
                className="text-lg font-semibold text-blue-600 hover:underline transition-all duration-200"
                href={`/quiz/statistics/${game.game_id}`}
              >
                {game.topic}
              </Link>
              <div className="flex items-center text-sm text-gray-500">
                <Clock className="w-4 h-4 mr-1 text-slate-400" />
                <span>
                  {new Date(game.timeEnded ?? game.timeStarted).toLocaleString(
                    "en-US",
                    { dateStyle: "medium", timeStyle: "short" }
                  )}
                </span>
              </div>
              <p className="text-sm text-gray-700 font-medium">
                {game.gameType === "mcq" ? "Multiple Choice" : "Open-Ended"}
              </p>
            </div>
          </div>
          <div>
            <Link
              href={`/quiz/statistics/${game.game_id}`}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-all duration-200"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryComponent;
