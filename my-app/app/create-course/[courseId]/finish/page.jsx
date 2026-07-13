"use client";

import { CourseList } from "../../../../configs/dbSchema";
import { and, eq } from "drizzle-orm";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import CourseBasicInfo from "../_components/CourseBasicInfo";
import { db } from "../../../../configs/dbConnect";
import { HiOutlineClipboardDocumentCheck } from "react-icons/hi2";

function FinishScreen({ params }) {
  const [course, setCourse] = useState(null); // Initialize as null instead of an empty array
  const [isCopied, setIsCopied] = useState(false); // State to track if link is copied
  const router = useRouter();

  useEffect(() => {
    if (params) {
      GetCourse();
    }
  }, [params]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseList)
      .where(and(eq(CourseList.courseId, params?.courseId)));
    if (result.length > 0) {
      setCourse(result[0]); // Set course data correctly
    } else {
      setCourse(null); // Handle the case where no course is found
    }
    console.log(result);
  };

  const refreshData = (status) => {
    if (status) {
      GetCourse(); // Reload course data if needed
    }
  };

  const copyToClipboard = async () => {
    if (course) {
      await navigator.clipboard.writeText(
        `${process.env.NEXT_PUBLIC_HOST_NAME}/course/${course?.courseId}`
      );
      setIsCopied(true); // Set copied state to true
      // Reset the copied state after 2 seconds
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleGoBack = () => {
    // Manually navigate back to the dashboard
    router.replace("/dashboard");
  };

  return (
    <div className="px-10 md:px-20 lg:px-44 py-7">
      {/* Pass the course and refreshData as props */}
      <h2 className="text-center font-semibold text-2xl my-3 text-primary">
        Congrats! Your Course Is Ready...
      </h2>

      {course ? (
        <CourseBasicInfo course={course} refreshData={refreshData} />
      ) : (
        <p>Loading course information...</p>
      )}
      <h2 className="mt-3 font-semibold">Course URL:</h2>
      <h2
        className="border-black text-center text-gray-500 hover:text-blue-500 hover:shadow-blue-500 border-2 p-2 rounded-lg flex gap-5 items-center justify-center cursor-pointer "
        onClick={copyToClipboard}
      >
        {process.env.NEXT_PUBLIC_HOST_NAME}/course/{course?.courseId}
        <HiOutlineClipboardDocumentCheck className="h-5 w-5" />
      </h2>

      {isCopied && (
        <p className="text-green-500 text-center mt-2">Copied!</p> // Display copied message
      )}

      <button
        onClick={handleGoBack}
        className="absolute bottom-5 right-2 p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-3 rounded-xl shadow-lg hover:shadow-blue-500 hover:shadow-xl transition duration-300 hover:scale-105"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default FinishScreen;
