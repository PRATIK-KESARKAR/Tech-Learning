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
import { Input } from "../../../../components/ui//input";
import { Textarea } from "../../../../components/ui//textarea";
import { db } from "../../../../configs/dbConnect";
import { CourseList } from "../../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import { Button } from "../../../../components/ui/button";
import { useRouter } from "next/navigation";

function EditChapters({ course, index, refreshData }) {
  const [name, setName] = useState();
  const [about, setAbout] = useState();
  const route = useRouter();

  useEffect(() => {
    setName(course?.courseOutput?.course?.chapters[index].name);
    setAbout(course?.courseOutput?.course?.chapters[index].about);
  }, [course]);

  const onUpdateHandler = async () => {
    if (!course) return;

    const updatedChapters = [...course?.courseOutput?.course?.chapters];

    updatedChapters[index] = {
      ...updatedChapters[index],
      name: name,
      about: about,
    };

    const updatedCourseOutput = {
      ...course.courseOutput,
      course: {
        ...course.courseOutput.course,
        chapters: updatedChapters,
      },
    };

    const result = await db
      .update(CourseList)
      .set({
        courseOutput: updatedCourseOutput,
      })
      .where(eq(CourseList?.id, course?.id))
      .returning({ id: CourseList.id });

    route.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger>
        <HiPencilSquare className="ml-4 text-primary hover:text-secondary transition-colors duration-300 cursor-pointer" />
      </DialogTrigger>
      <DialogContent className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-lg p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-800">Edit Chapter</DialogTitle>
          <DialogDescription>
            <div className="mt-4">
              <label className="block text-gray-600 font-semibold">Chapter Name</label>
              <Input
                defaultValue={course?.courseOutput?.course?.chapters[index].name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 transition duration-200"
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-600 font-semibold">About</label>
              <Textarea
                className="mt-2 h-40 border rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 transition duration-200"
                defaultValue={course?.courseOutput?.course?.chapters[index].about}
                onChange={(event) => setAbout(event.target.value)}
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

export default EditChapters;
