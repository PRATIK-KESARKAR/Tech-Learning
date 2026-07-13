"use client";

import React, { useEffect, useState } from "react";
import { use } from "react"; // Import React's use for unwrapping promises
import { db } from "../../../../configs/dbConnect";
import { MockInterview } from "../../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import { BsFillWebcamFill } from "react-icons/bs";
import Webcam from "react-webcam";
import { Button } from "../../../../components/ui/button";
import { Lightbulb } from "lucide-react";
import Link from "next/link";

const Interview = ({ params: paramsPromise }) => {
  const params = use(paramsPromise); // Unwrap the params Promise
  const [interviewData, setInterviewData] = useState();
  const [webCamEnabled, setWebCamEnabled] = useState(false);

  useEffect(() => {
    console.log(params.interviewId);
    GetInterviewDetails();
  }, [params.interviewId]);

  const GetInterviewDetails = async () => {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, params.interviewId));

    setInterviewData(result[0]);
    console.log(result);
  };

  return (
    <div className="my-10 flex items-center justify-center flex-col mt-10">
      {interviewData && (
        <h2 className="font-bold text-2xl self-start ml-56 mt-20">Let's Get Started</h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-[1100px]">

        {interviewData && (
          <div className="flex flex-col my-5 gap-5">
            <div className="p-5 rounded-lg border">
              <h2 className="text-lg">
                <strong>Job Role/Job Position: </strong>
                {interviewData.jobPosition}
              </h2>
              <h2 className="text-lg">
                <strong>Job Description/Tech Stack: </strong>
                {interviewData.jobDesc}
              </h2>
              <h2 className="text-lg">
                <strong>Years of Experience: </strong>
                {interviewData.jobExperience}
              </h2>
            </div>

            <div className="p-5 border rounded-lg border-blue-300 bg-blue-100">
              <h2 className="flex gap-2 items-center">
                <Lightbulb /> <strong>Information</strong>
              </h2>
              <h2 className="mt-3 text-blue-500">
                {process.env.NEXT_PUBLIC_INFORMATION}
              </h2>
            </div>
          </div>
        )}

        {interviewData && (
          <div>
            {webCamEnabled ? (
              <Webcam audio style={{ height: 300, width: 300 }} />
            ) : (
              <>
                <BsFillWebcamFill className="h-72 w-full my-7 p-20 bg-gray-300 rounded-lg" />
                <Button className="w-full" onClick={() => setWebCamEnabled(true)}>
                  Enable Web Cam and Microphone
                </Button>
              </>
            )}
          </div>
        )}
      </div>

      {interviewData && (
        <div className="flex justify-end items-end mt-2">
          <Link href={`/interview/play/${params.interviewId}/start`}>
            <Button>
              Start Interview
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Interview;
