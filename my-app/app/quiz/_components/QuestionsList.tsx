"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table.tsx";

// TypeScript type aligned with your Questions schema
type QuestionType = {
  question_id: string;
  question: string;
  answer: string;
  userAnswer: string | null;
  percentageCorrect: number | null;
  isCorrect: boolean | null;
  questionType: "mcq" | "open_ended";
};

type Props = {
  questions: QuestionType[];
};

const QuestionsList = ({ questions }: Props) => {
  return (
    <Table className="mt-4">
      <TableCaption>End of list.</TableCaption>
      <TableHeader className="bg-gradient-to-t from-blue-100 to-violet-200">
        <TableRow>
          <TableHead className="w-[10px]">No.</TableHead>
          <TableHead>Question & Correct Answer</TableHead>
          <TableHead>Your Answer</TableHead>
          {/* Conditional header for open_ended accuracy */}
          {questions[0]?.questionType === "open_ended" && (
            <TableHead className="w-[10px] text-right">Accuracy</TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {questions.map(
          (
            { question, answer, userAnswer, percentageCorrect, isCorrect, questionType },
            index
          ) => (
            <TableRow key={index} className="hover:bg-blue-50 shadow-md">
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell>
                {question} <br />
                <span className="font-semibold">{answer}</span>
              </TableCell>
              {/* Conditional rendering for open_ended vs mcq */}
              <TableCell
                className={`${
                  questionType === "mcq" && isCorrect !== null
                    ? isCorrect
                      ? "text-green-600"
                      : "text-red-600"
                    : ""
                } font-semibold`}
              >
                {userAnswer || "-"}
              </TableCell>
              {/* Display percentageCorrect only for open_ended */}
              {questionType === "open_ended" && (
                <TableCell className="text-right">
                  {percentageCorrect !== null ? `${percentageCorrect}%` : "N/A"}
                </TableCell>
              )}
            </TableRow>
          )
        )}
      </TableBody>
    </Table>
  );
};

export default QuestionsList;
