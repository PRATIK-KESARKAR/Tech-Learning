"use client"

import React, { use, useEffect, useState } from 'react'
import { db } from '../../../../../configs/dbConnect';
import { eq } from 'drizzle-orm';
import { MockInterview } from '../../../../../configs/dbSchema';

const StartInterview = ({ params: paramsPromise }) => {

  const params = use(paramsPromise);
  const [interviewData, setInterviewData] = useState();
  const [mockInterviewQuestions,setMockInterviewQuestions]=useState();

  useEffect(()=>{
    GetInterviewDetails();
  },[])

  const GetInterviewDetails = async () => {
      const result = await db
        .select()
        .from(MockInterview)
        .where(eq(MockInterview.mockId, params.interviewId));
  
      const jsonMockResp = JSON.parse(result[0].jsonMockResp)
      setMockInterviewQuestions(jsonMockResp);
      setInterviewData(result[0]);
    };
  

  return (
    <div>StartInterview</div>
  )
}

export default StartInterview