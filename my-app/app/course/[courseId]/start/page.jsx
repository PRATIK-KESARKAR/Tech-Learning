"use client";

import { db } from "../../../../configs/dbConnect";
import { Chapters, CourseList, Users } from "../../../../configs/dbSchema";
import { and, eq } from "drizzle-orm";
import React, { use, useEffect, useState } from "react";
import ChapterListCard from "./_components/ChapterListCard";
import ChapterContent from "./_components/ChapterContent";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../../../../components/ui/button";
import { useClerk } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import Cookies from "js-cookie";

function CourseStart({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const [course, setCourse] = useState();
  const [selectedChapter, setSelectedChapter] = useState();
  const [chapterContent, setChapterContent] = useState();
  const { isSignedIn, user } = useUser();

  const [lastLoginTime, setLastLoginTime] = useState("00:00:00"); // For last login display
  const [stopwatchTime, setStopwatchTime] = useState("00:00:00"); // For tracking time spent

  // Helper function to format time
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Update the last login time in the database
  const updateLastLoginTime = async (userEmail) => {
    try {
      const now = new Date().toISOString();
      await db.update(Users)
        .set({ last_login: now })
        .where(eq(Users.email, userEmail))
        .execute();
      console.log("Last login time updated successfully");
    } catch (error) {
      console.error("Error updating last login time:", error);
    }
  };

  // Fetch the last login time from the database and set it in a cookie
  const fetchLastLoginTime = async () => {
    if (user) {
      try {
        const userEmail = user.emailAddresses[0].emailAddress;
        const userRecord = await db
          .select()
          .from(Users)
          .where(eq(Users.email, userEmail))
          .execute();

          if (userRecord.length > 0) {
            const lastLogin = new Date(userRecord[0].last_login);
            const lastLoginFormatted = `${String(lastLogin.getHours()).padStart(2, '0')}:${String(lastLogin.getMinutes()).padStart(2, '0')}:${String(lastLogin.getSeconds()).padStart(2, '0')}`;
            setLastLoginTime(lastLoginFormatted);
            Cookies.set(`lastLogin_${userEmail}`, lastLoginFormatted); // Store in user-specific cookie
          } else {
            console.log("No last login time found for the user.");
          }
  
      } catch (error) {
        console.error("Error fetching last login time:", error);
      }
    }
  };

  // Start the stopwatch and save time spent in cookies
  useEffect(() => {
    if (isSignedIn && user) {
      const userEmail = user.emailAddresses[0].emailAddress;
      fetchLastLoginTime();
      updateLastLoginTime(userEmail); // Call this function to update the `last_login` field

      // Initialize stopwatch
      const savedTime = parseInt(Cookies.get(`timeSpent_${userEmail}`) || "0", 10);
      let seconds = savedTime;

      const intervalId = setInterval(() => {
        seconds++;
        Cookies.set(`timeSpent_${userEmail}`, seconds); // Save time in cookies
        setStopwatchTime(formatTime(seconds));
      }, 1000);

      return () => clearInterval(intervalId);
    }
  }, [isSignedIn, user]);

  const resetStopwatchOnLogout = () => {
    if (user) {
      const userEmail = user.emailAddresses[0].emailAddress;
      Cookies.remove(`timeSpent_${userEmail}`); // Clear user-specific time spent cookie
    }
  };

  useEffect(() => {
    if (params?.courseId) {
      GetCourse();
    }
  }, [params]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseList)
      .where(eq(CourseList?.courseId, params?.courseId));
    setCourse(result[0]); // Set course data
    GetSelectedChapterContent(0);
  };

  const GetSelectedChapterContent = async (chapterId) => {
    if (!selectedChapter || !course) return; // Ensure the chapter and course are available

    const result = await db
      .select()
      .from(Chapters)
      .where(
        and(
          eq(Chapters?.chapterId, chapterId),
          eq(Chapters.courseId, course?.courseId)
        )
      );

    setChapterContent(result[0]); // Assuming you expect a single chapter's content
    console.log(result);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">

      {/* Sidebar */}
      <div className="fixed top-0 left-0 md:w-72 w-full md:block h-full border-r shadow-md bg-white z-10">
        <h2 className="font-semibold text-lg bg-blue-600 p-4 text-white rounded-t-lg">
          {course?.courseOutput?.course?.name}
        </h2>

        <div>
          {course?.courseOutput?.course?.chapters?.map((chapter, index) => (
            <div
              key={index}
              className={`cursor-pointer hover:bg-blue-100 transition duration-300 ${
                selectedChapter?.name === chapter?.name ? "bg-blue-200" : ""
              }`}
              onClick={() => {
                setSelectedChapter(chapter);
                GetSelectedChapterContent(index); // Fetch the content for the selected chapter
              }}
            >
              <ChapterListCard chapter={chapter} index={index} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-14 w-[80%] px-4 ml-6 bg-blue-100 mb-3 rounded-3xl py-3 shadow-lg">
          <h2 className="font-semibold pl-10">Last Login Time</h2>
          <p className="text-gray-500 pl-16">{lastLoginTime}</p>

          <h2 className="font-semibold pl-[3.2rem]">Time Spent</h2>
          <p className="text-gray-500 pl-[4rem] mb-2">{stopwatchTime}</p>

        </div>
        <div className="absolute mt-3 bottom-2 ml-2">
                    <Link href={"/dashboard"}>
                      <Button className="px-4 py-6 ml-10 w-full rounded-md bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg hover:opacity-90 hover:scale-105 transition duration-300">
                          Back to Dashboard
                      </Button>
                    </Link>
                </div>
      </div>

      {/* Main Content */}
      <div className="ml-0 md:ml-72 w-full p-6 bg-gray-100">
        <ChapterContent chapter={selectedChapter} content={chapterContent} />
      </div>
    </div>
  );
}

export default CourseStart;
