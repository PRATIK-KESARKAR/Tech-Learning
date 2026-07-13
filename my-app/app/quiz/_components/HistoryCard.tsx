"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card.tsx";
import { useRouter } from "next/navigation";
import { History } from "lucide-react";

const HistoryCard = () => {
  const router = useRouter();

  return (
    <Card
      className="hover:cursor-pointer group bg-gradient-to-br text-white shadow-lg transition-transform transform hover:scale-100 hover:shadow-2xl"
      onClick={() => {
        router.push("/quiz/history");
      }}
    >
      {/* Card Header */}
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-2xl font-extrabold tracking-wide text-black">
          History
        </CardTitle>
        <div className="bg-white rounded-full p-2">
          <History size={28} strokeWidth={2.5} className="text-green-600 group-hover:text-teal-600 transition-colors" />
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <p className="text-md font-medium text-black/90 leading-relaxed">
          Review your past quiz attempts and track your progress.
        </p>
      </CardContent>
    </Card>
  );
};

export default HistoryCard;
