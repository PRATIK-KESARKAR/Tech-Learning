"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import QuizCreation from "./_components/QuizCreation";

const QuizPage = () => {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") ?? ""; // Fetch topic safely

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-blue-100 flex items-center justify-center">
      <QuizCreation topic={topic} />
    </div>
  );
};

export default QuizPage;
