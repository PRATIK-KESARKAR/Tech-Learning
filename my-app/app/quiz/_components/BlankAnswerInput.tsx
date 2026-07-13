import React, { useState, useEffect } from "react";
import keyword_extractor from "keyword-extractor";

type Props = {
  answer: string;
  setBlankAnswer: React.Dispatch<React.SetStateAction<string>>;
};

const blank = "_____";

const BlankAnswerInput = ({ answer, setBlankAnswer }: Props) => {
  const [userInputs, setUserInputs] = useState<string[]>([]);

  // Extract keywords to create blanks
  const keywords = React.useMemo(() => {
    const words = keyword_extractor.extract(answer, {
      language: "english",
      remove_digits: true,
      return_changed_case: false,
      remove_duplicates: false,
    });
    const shuffled = words.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 2); // Pick 2 random keywords
  }, [answer]);

  // Replace keywords with blanks
  const answerWithBlanks = React.useMemo(() => {
    return keywords.reduce((acc, curr) => acc.replaceAll(curr, blank), answer);
  }, [answer, keywords]);

  // Initialize userInputs array when a new question is loaded
  useEffect(() => {
    setUserInputs(new Array(keywords.length).fill("")); // Initialize input fields
  }, [answer, keywords]);

  // Update a specific input field
  const handleInputChange = (index: number, value: string) => {
    const updatedInputs = [...userInputs];
    updatedInputs[index] = value;
    setUserInputs(updatedInputs);

    // Reconstruct the answer by replacing blanks with user inputs
    const reconstructedAnswer = answerWithBlanks.split(blank).reduce((acc, part, i) => {
      return acc + part + (updatedInputs[i] || "");
    }, "");

    setBlankAnswer(reconstructedAnswer.trim());
  };

  return (
    <div className="flex justify-start w-full mt-4">
      <h1 className="text-xl font-semibold">
        {answerWithBlanks.split(blank).map((part, index) => (
          <React.Fragment key={index}>
            {part}
            {index < keywords.length && (
              <input
                className="text-center border-b-2 border-black dark:border-white w-28 focus:border-2 focus:border-b-4 focus:outline-none"
                type="text"
                value={userInputs[index] || ""}
                onChange={(e) => handleInputChange(index, e.target.value)}
              />
            )}
          </React.Fragment>
        ))}
      </h1>
    </div>
  );
};

export default BlankAnswerInput;
