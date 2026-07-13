"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card.tsx";
import Link from "next/link";

const RecentActivityCard = () => {
  return (
    <Card
      className="group col-span-4 lg:col-span-5 hover:cursor-pointer hover:opacity-90 bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-lg transition-transform transform hover:scale-100 hover:shadow-2xl"
    >
      <CardHeader>
        <CardTitle className="text-2xl font-extrabold tracking-wide">
          <Link href="/quiz/history" className="hover:text-gray-200">
            Recent Activity
          </Link>
        </CardTitle>
        <CardDescription className="text-md font-medium text-white/90">
          You have played a total of 7 quizzes.
        </CardDescription>
      </CardHeader>
      <CardContent className="max-h-[580px] overflow-scroll">
        <div className="space-y-4">
          <div className="bg-gray-800 p-4 rounded-lg shadow-md">
            <p className="text-sm text-gray-200">Quiz 1: Completed on 12/10/2024</p>
            <p className="text-sm text-gray-200">Score: 85%</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-md">
            <p className="text-sm text-gray-200">Quiz 2: Completed on 12/15/2024</p>
            <p className="text-sm text-gray-200">Score: 90%</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-md">
            <p className="text-sm text-gray-200">Quiz 3: Completed on 12/17/2024</p>
            <p className="text-sm text-gray-200">Score: 92%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentActivityCard;
