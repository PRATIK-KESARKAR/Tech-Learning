"use client";

import { db } from "../../../configs/dbConnect";
import { Chapters, CourseList } from "../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import React, { useEffect, useState } from "react";
import CourseBasicInfo from "./_components/CourseBasicInfo";
import CourseDetail from "./_components/CourseDetail";
import ChapterList from "./_components/ChapterList";
import { Button } from "../../../components/ui/button";
import { GenerateChapterContent_AI } from "../../../configs/AiModel";
import LoadingDialog from "../_components/LoadingDialog";
import { useRouter } from "next/navigation";
import service from "../../../configs/service";
import { useUser } from "@clerk/nextjs";

function CourseLayout({ params }) {
  useEffect(() => {
    if (params) GetCourse();
  }, [params]);

  const [course, setCourse] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { isSignedIn, user } = useUser();

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseList)
      .where(eq(CourseList.courseId, params.courseId));

    console.log("Fetched Course:", result); // Log the fetched course
    setCourse(result[0]);
  };

  const GenerateChapterContent = async () => {
    setLoading(true);
    const chapters = course?.courseOutput?.course?.chapters;
  
      // Iterate over all chapters using for...of loop
      for (const [index, chapter] of chapters.entries()) {
        const PROMPT = `Explain the concept in detail on the topic: ${course?.name} Chapter: ${chapter?.name}. Please provide the explanation only in English, along with a JSON format containing a list of objects. Each object should have the following fields: title, detailed explanation of the given chapter, and a code example (if applicable, format the code in a <precode> field). Additionally, ensure that any video recommendations or content are exclusively in English.`;
        console.log(PROMPT);
  
        try{
          let videoId='';

          service.getVideos(course?.name+':'+chapter?.name).then(resp=>{
            console.log(resp);
            videoId=resp[0]?.id?.videoId;
          });

          const result = await GenerateChapterContent_AI.sendMessage(PROMPT);
          console.log(result?.response?.text());
          const content = JSON.parse(result?.response?.text());

          await db.insert(Chapters).values({
            chapterId:index,
            courseId:course?.courseId,
            content:content,
            videoId:videoId
          })

        }
        catch(e){
          setLoading(false);
          console.log(e);
        }

      }


      if(user){
        await db.update(CourseList)
          .set({
            publish: true,
            creator_email: user.emailAddresses[0].emailAddress
          })
          .where(eq(CourseList.courseId, course?.courseId)); // Ensure only the specific course is updated
      }
      
      router.replace('/create-course/'+course?.courseId+'/finish');
  }
  

  return (
    <div className="mt-10 px-7 md:px-20 lg:px-44">
      <h2 className="font-bold text-center text-2xl">Course Layout</h2>

      <LoadingDialog loading={loading} />

      <CourseBasicInfo course={course} refreshData={GetCourse} />

      <CourseDetail course={course} />

      <ChapterList course={course} refreshData={GetCourse} />

      <Button className="my-10 bg-blue-500 text-white hover:bg-blue-600" onClick={GenerateChapterContent}>
        Generate Course Content
      </Button>
    </div>
  );
}

export default CourseLayout;
