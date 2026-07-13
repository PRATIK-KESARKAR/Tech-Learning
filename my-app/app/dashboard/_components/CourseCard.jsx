import Image from 'next/image';
import React from 'react';
import { HiOutlineBookOpen } from "react-icons/hi2";
import { BsThreeDotsVertical } from "react-icons/bs";
import DropDownOption from './DropDownOption';
import Link from 'next/link';
import { db } from '../../../configs/dbConnect';
import { CourseList } from '../../../configs/dbSchema';
import { eq } from 'drizzle-orm';

function CourseCard({ course, refreshData }) {
  const handleOnDelete = async () => {
    try {
      // Perform the delete operation in the database
      await db
        .delete(CourseList)
        .where(eq(CourseList.courseId, course.courseId));

      console.log('Course deleted from the database successfully');

      // Trigger the refreshData function to update the UI
      if (refreshData) {
        refreshData(); // Refresh the dashboard to reflect the deleted course
      }
    } catch (error) {
      console.error("Error deleting course from database:", error);
    }
  };

  return (
    <div className="hover:shadow-blue-500 shadow-lg rounded-xl overflow-hidden transform transition-transform hover:scale-105 duration-300">
      <Link href={`/course/${course?.courseId}`}>
        <div className="relative">
          <Image
            src={course?.courseBanner}
            width={300}
            height={200}
            className="w-full h-[200px] object-cover"
            alt="Course Banner"
          />
        </div>
      </Link>
      <div className="p-4 bg-white">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold text-gray-700">
            {course?.courseOutput?.course?.name}
          </h2>
          <DropDownOption handleOnDelete={handleOnDelete}>
            <BsThreeDotsVertical className="text-gray-500 cursor-pointer" />
          </DropDownOption>
        </div>
        <p className="text-sm text-gray-500 mb-4">{course?.category}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            <HiOutlineBookOpen />
            {course?.courseOutput?.course?.numberOfChapters} Chapters
          </span>
          <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full">
            {course?.level}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
