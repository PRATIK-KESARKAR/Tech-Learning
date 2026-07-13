"use client";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import React from "react";
import D3WordCloud from "react-d3-cloud";

type Props = {
  formattedTopics: { text: string; value: number }[]; // Expecting formatted topics as props
};

const fontSizeMapper = (word: { value: number }) =>
  Math.log2(word.value) * 3 + 12;

const WordCloud = ({ formattedTopics }: Props) => {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <div className="text-sm">
      <D3WordCloud
        data={formattedTopics} // Use the provided formattedTopics
        font="Times"
        fontSize={fontSizeMapper}
        rotate={0}
        padding={10}
        fill={theme === "dark" ? "white" : "black"}
        height={250}
        onWordClick={(e, d) => {
          // Navigate to quiz page with the topic as a query parameter
          router.push(`/quiz/questionaire?topic=${d.text}`);
        }}
      />
    </div>
  );
};

export default WordCloud;
