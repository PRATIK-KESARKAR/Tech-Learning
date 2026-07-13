"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card.tsx";
import WordCloud from "./WordCloud";
import { Topiccount } from "../../../configs/dbSchema.jsx";
import { db } from "../../../configs/dbConnect.jsx";

const HotTopicsCard = () => {
  const [formattedTopics, setFormattedTopics] = useState<
    { text: string; value: number }[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        // Fetch data from the `topiccount` table
        const topics = await db.select().from(Topiccount);

        // Format data for WordCloud component
        const formatted = topics.map((topic) => ({
          text: topic.topic || "Untitled", // Default to "Untitled" if topic is null
          value: topic.count || 0, // Default to 0 if count is null
        }));

        setFormattedTopics(formatted);
      } catch (error) {
        console.error("Error fetching topics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, []);


  return (
    <Card
      className="hover:cursor-pointer group bg-gradient-to-br text-white shadow-lg transition-transform transform hover:scale-100 hover:shadow-2xl"
    >
      <CardHeader>
        <CardTitle className="text-2xl font-extrabold tracking-wide text-black">
          Hot Topics
        </CardTitle>
        <CardDescription className="text-md font-medium text-black/90">
          Click on a topic to start a quiz on it.
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <WordCloud formattedTopics={formattedTopics} />
      </CardContent>
    </Card>
  );
};

export default HotTopicsCard;

