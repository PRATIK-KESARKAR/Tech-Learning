import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog";
import { HiPencilSquare } from "react-icons/hi2";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";
import { Button } from "../../../../components/ui//button";
import { db } from "../../../../configs/dbConnect";
import { CourseList } from "../../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import { useRouter } from "next/navigation";

function EditCourseBasicInfo({ course, refreshData }) {
  const [name, setName] = useState();
  const [description, setDescription] = useState();
  const route = useRouter();

  useEffect(() => {
    setName(course?.courseOutput?.course?.name);
    setDescription(course?.courseOutput?.course?.description);
  }, [course]);

  const onUpdateHandler = async () => {
    if (!course) return;

    const updatedCourseOutput = {
      ...course.courseOutput,
      course: {
        ...course.courseOutput.course,
        name: name,
        description: description,
      },
    };

    const result = await db
      .update(CourseList)
      .set({
        courseOutput: updatedCourseOutput,
      })
      .where(eq(CourseList?.id, course?.id))
      .returning({ id: CourseList.id });

    console.log(result);
    route.refresh();
    
  };

  return (
    <Dialog>
      <DialogTrigger>
        <HiPencilSquare className="ml-4 text-primary hover:text-secondary transition-colors duration-300 cursor-pointer" />
      </DialogTrigger>
      <DialogContent className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-lg p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-800">
            Edit Course Title & Description
          </DialogTitle>
          <DialogDescription>
            <div className="mt-4">
              <label className="block text-gray-600 font-semibold">Course Title</label>
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition duration-200"
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-600 font-semibold">Description</label>
              <Textarea
                className="mt-2 h-40 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition duration-200"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>
            <Button
              onClick={onUpdateHandler}
              className="bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Update
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default EditCourseBasicInfo;
