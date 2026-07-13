"use client";

import ChapterList from "../../../app/create-course/[courseId]/_components/ChapterList";
import CourseBasicInfo from "../../../app/create-course/[courseId]/_components/CourseBasicInfo";
import CourseDetail from "../../../app/create-course/[courseId]/_components/CourseDetail";
import LoadingDialog from "../../../app/create-course/_components/LoadingDialog";
import { db } from "../../../configs/dbConnect";
import { CourseList } from "../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import Image from "next/image";
import React, { useEffect, useState } from "react";

function Course({ params }) {
  useEffect(() => {
    params && GetCourse();
  }, [params]);

  const [course, setCourse] = useState();
  const [loading, setLoading] = useState(false);

  const GetCourse = async () => {
    setLoading(true);
    const result = await db
      .select()
      .from(CourseList)
      .where(eq(params?.courseId, CourseList?.courseId));
    setCourse(result[0]);
    setLoading(false);
    console.log(result);
  };

  return (
    <div className="bg-blue-50">
      <div>
        <div className="flex justify-center items-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 h-20 shadow-md relative">
          <Image
            src="/logo.png"
            width={50}
            height={50}
            alt="Logo"
            className="rounded-full border-2 border-blue-500"
          />
          <h1 className="pl-2 font-serif font-bold text-xl tracking-wide text-white">
            Tech Learning
          </h1>
        </div>
      </div>

      <div className="px-10 md:px-20 lg:px-44 p-10">
        <LoadingDialog loading={loading} />

        <CourseBasicInfo course={course} edit={false} />

        <CourseDetail course={course} />

        <ChapterList course={course} edit={false} />
      </div>
    </div>
  );
}

export default Course;
