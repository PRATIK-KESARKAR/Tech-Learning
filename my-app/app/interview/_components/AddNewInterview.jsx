import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog"
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { chatSession } from "../../../configs/MockAIModel";
import { LoaderCircle } from 'lucide-react';
import {v4 as uuidv4 } from 'uuid';
import { useUser } from "@clerk/clerk-react";
import { db } from '../../../configs/dbConnect';
import { MockInterview } from '../../../configs/dbSchema';
import moment from "moment/moment"
import { useRouter } from 'next/navigation';


const AddNewInterview = () => {

  const [openDailog, setOpenDailog] = useState(false);
  const [jobPosition, setJobPosition]=useState();
  const [jobDesc, setJobDesc]=useState();
  const [jobExperience, setJobExperience]=useState();
  const [loading, setLoading] = useState(false);
  const [jsonResponse, setJsonResponse] = useState([]);
  const {user} = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
  
    try {
      // Log the input data for debugging
      console.log(jobPosition, jobDesc, jobExperience);
  
      // Construct the input prompt
      const InputPrompt = `Job Position: ${jobPosition}, Job Description: ${jobDesc}, Years of Experience: ${jobExperience}. Based on this information, please give me ${process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT} interview questions with answers in JSON format. Provide "Question" and "Answer" as fields in JSON.`;
  
      // Ensure chatSession is initialized before sending the message
      const session = await chatSession();
      const result = await session.sendMessage(InputPrompt);
      
      const MockJsonResponse = (result.response.text()).replace('```json','').replace('```','');
      console.log(JSON.parse(MockJsonResponse));
      setJsonResponse(MockJsonResponse);

      const resp = await db.insert(MockInterview)
                              .values({
                              mockId: uuidv4(),
                              jsonMockResp:MockJsonResponse,
                              jobPosition: jobPosition,
                              jobDesc: jobDesc,
                              jobExperience:jobExperience,
                              createdBy:user?.emailAddresses[0].emailAddress,
                              createdAt:moment().format('DD-MM-yyyy')
                    }).returning({mockId:MockInterview.mockId});
      console.log("Inserted ID:",resp);    
      
      if(resp){
        setOpenDailog(false);
        router.push(`/interview/play/${resp[0].mockId}`);
      }

      setLoading(false);
      
    } catch (error) {
      console.error("Error in onSubmit:", error);
      setLoading(false);
    }
  };
  

  return (
    <div>
      <div className='p-10 px-32 border rounded-lg hover:cursor-pointer group bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl' onClick={()=>setOpenDailog(true)}>
        <h2 className='font-bold text-lg text-center'>+ Add New</h2>
      </div>
      <Dialog open={openDailog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Tell us more about your job interviwing</DialogTitle>
            <DialogDescription>
            <form onSubmit={onSubmit}>
              <div>
                <h2>Add Details about yout job position/role, Job description and year</h2>

                  <div className='mt-7 my-3'>
                    <label>Job Role/Job Position</label>
                    <Input placeholder="Ex. Full Stack Developer" required onChange={(event)=>setJobPosition(event.target.value)} />
                  </div>
                  <div className=' my-3'>
                    <label>Job Description/ Tech Stack (In Short)</label>
                    <Textarea placeholder="Ex. React, Angular, NodeJs, MySql etc" required onChange={(event)=>setJobDesc(event.target.value)} />
                  </div>
                  <div className=' my-3'>
                    <label>Years of experience</label>
                    <Input placeholder="Ex.5" type="number" min="0" max="100" required onChange={(event)=>setJobExperience(event.target.value)} />
                  </div>
              </div>

              <div className='flex gap-5 justify-end'>
                  <Button type='submit' variant="ghost" onClick={()=>setOpenDailog(false)}>Cancel</Button>
                  <Button type='submit' disabled={loading}>{loading ?<><LoaderCircle className='animate-spin' />'Generating'</>: 'Start Interview'}</Button>
              </div>
            </form>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

    </div> 
  )
}

export default AddNewInterview