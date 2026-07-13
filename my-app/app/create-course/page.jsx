// CreateCourse.jsx

"use client";

import React, { useState, useContext, useEffect } from "react";
import { HiMiniSquares2X2 } from "react-icons/hi2";
import { HiLightBulb } from "react-icons/hi";
import { HiClipboardCheck } from "react-icons/hi";
import { Button } from "../../components/ui/button";
import SelectCategory from "./_components/SelectCategory";
import TopicDescription from "./_components/TopicDescription";
import SelectOption from "./_components/SelectOption";
import UserInputContext from "../_context/UserInputContext";
import { GenerateCourseLayout_AI } from "../../configs/AiModel";
import { v4 as uuidv4 } from 'uuid';
import { db } from "../../configs/dbConnect";
import { CourseList } from "../../configs/dbSchema";
import { useRouter } from "next/navigation";
import LoadingDialog from "./_components/LoadingDialog"; // Import the loading dialog
import { useUser } from "@clerk/nextjs";

function CreateCourse() {

  const { user } = useUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress;

  const StepperOptions = [
    {
      id: 1,
      name: "Category",
      icon: <HiMiniSquares2X2 />,
    },
    {
      id: 2,
      name: "Topic & Desc",
      icon: <HiLightBulb />,
    },
    {
      id: 3,
      name: "Options",
      icon: <HiClipboardCheck />,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);  // Loading state

  const [userCourseInput, setUserCourseInput] = useContext(UserInputContext);

  useEffect(() => {
    console.log(userCourseInput);
  }, [userCourseInput]);

  const handleNext = () => {
    if (activeIndex < StepperOptions.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      GenerateCourseLayout();
    }
  };

  const handlePrevious = () => {
    if (activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  const checkStatus = () => {
    if (userCourseInput.length === 0) {
      return true;
    }

    if (activeIndex === 0 && userCourseInput.category === undefined) {
      return true;
    }

    if (activeIndex === 1 && userCourseInput.topic === undefined) {
      return true;
    }

    if (activeIndex === 1 && userCourseInput.description === undefined) {
      return true;
    }

    if (
      activeIndex === 2 &&
      (userCourseInput.difficultyLevel === undefined ||
        userCourseInput.duration === undefined ||
        userCourseInput.chapters === undefined)
    ) {
      return true;
    }

    return false;
  };

  const router = useRouter();

  const GenerateCourseLayout = async () => {
    setLoading(true);  // Set loading to true when starting generation
    const BASIC_PROMPT =
      "Generate A Course Tutorial on Following Detail With field as Course Name, Description, Along with Chapter Name, about, Duration: ";
    const USER_INPUT_PROMPT = `
    Category: ${userCourseInput.category || "N/A"},
    Topic: ${userCourseInput.topic || "N/A"},
    Description: ${userCourseInput.description || "N/A"},
    Level: ${userCourseInput.difficultyLevel || "N/A"},
    Duration: ${userCourseInput.duration || "N/A"},
    Number of Chapters: ${userCourseInput.chapters || "N/A"}
    in JSON format
  `;

    const finalPrompt = `${BASIC_PROMPT}\n${USER_INPUT_PROMPT}`;

    try {
      const result = await GenerateCourseLayout_AI.sendMessage(finalPrompt);
      const courseLayout = await result.response.text();
      console.log(JSON.parse(courseLayout));
      SaveCourseLayoutInDb(courseLayout);
    } catch (err) {
      console.log("Error generating course layout: ", err);
      setLoading(false);  // Stop loading if there’s an error
    }
  };

  const SaveCourseLayoutInDb = async (courseLayout) => {
    const id = uuidv4(); // Generate a unique course ID
    setLoading(true);
  
    try {
  
      if (!userEmail) {
        console.error("User email not found!");
        return;
      }
  
      // Insert data into the database
      await db.insert(CourseList).values({
        courseId: id,
        name: userCourseInput.topic,
        level: userCourseInput.difficultyLevel,
        category: userCourseInput.category,
        courseOutput: courseLayout,
        creator_email: userEmail,
      });
  
      console.log("Data saved successfully to the database");
  
      router.replace("/create-course/" + id);
    } catch (error) {
      console.error("Error saving course to database:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-black via-gray-800 to-black opacity-800 rounded-xl min-h-screen p-8 custom-scrollbar">
      <div className="flex flex-col justify-center items-center p-8 bg-blue-50 shadow-xl rounded-lg mb-10">
        <h2 className="text-3xl text-blue-600 font-extrabold mb-4 cursor-pointer">
          Create Course
        </h2>

        <div className="flex mt-6 cursor-pointer">
          {StepperOptions.map((item, index) => (
            <div className="flex items-center cursor-pointer" key={item.id}>
              <div className="flex flex-col items-center w-[60px] md:w-[110px] cursor-pointer">
                
                <div
                  className={`p-4 rounded-full text-white cursor-pointer transition-all duration-300
                    ${activeIndex >= index ? "bg-blue-500 scale-110" : "bg-gray-300"}`}
                >
                  {item.icon}
                </div>
                <h2 className="mt-2 text-sm md:text-base text-center">{item.name}</h2>
              </div>
              {/* Line between steps */}
              {index !== StepperOptions.length - 1 && (
                <div
                  className={`mb-4 h-1 w-[60px] md:w-[120px] lg:w-[180px] rounded-full transition-all duration-300
                    ${activeIndex > index ? "bg-blue-500" : "bg-gray-300"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Component Section */}
      <div className="p-10 shadow-lg rounded-lg">
        {activeIndex == 0 ? (
          <SelectCategory />
        ) : activeIndex == 1 ? (
          <TopicDescription />
        ) : activeIndex == 2 ? (
          <SelectOption />
        ) : null}

        {/* Button Controls */}
        <div className="flex justify-between mt-6">
          {/* Previous Button (disabled if activeIndex is 0) */}
          <Button
            onClick={handlePrevious}
            disabled={activeIndex === 0}
            className={`m-4 px-6 py-3 rounded-lg transition-all duration-300 ${
              activeIndex === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            Previous
          </Button>

          {/* Next Button */}
          <Button
            disabled={checkStatus()}
            onClick={handleNext}
            className={`m-4 px-6 py-3 rounded-lg transition-all duration-300 ${
              checkStatus()
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
          >
            {activeIndex === StepperOptions.length - 1
              ? "Generate Course Layout"
              : "Next"}
          </Button>
        </div>
      </div>

      {/* Loading Dialog */}
      {loading && <LoadingDialog loading={loading}/>}
    </div>
  );
}

export default CreateCourse;
