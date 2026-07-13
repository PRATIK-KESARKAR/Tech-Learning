import React from "react";
import { BsBarChart } from "react-icons/bs";
import { FaRegClock } from "react-icons/fa";
import { IoBookOutline } from "react-icons/io5";

function CourseDetail({ course }) {
  return (
    <div className="border p-6 rounded-xl hover:shadow-blue-500 shadow-lg mt-3 bg-white transition-transform transform hover:-translate-y-1 duration-300">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div className="flex gap-4 items-center">
          <BsBarChart className="text-4xl text-primary" />
          <div>
            <h2 className="text-sm text-gray-500">Skill Level</h2>
            <h2 className="text-lg font-semibold text-gray-800">{course?.level}</h2>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <FaRegClock className="text-4xl text-primary" />
          <div>
            <h2 className="text-sm text-gray-500">Duration</h2>
            <h2 className="text-lg font-semibold text-gray-800">
              {course?.courseOutput?.course?.duration}
            </h2>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <IoBookOutline className="text-4xl text-primary" />
          <div>
            <h2 className="text-sm text-gray-500">Number of Chapters</h2>
            <h2 className="text-lg font-semibold text-gray-800">
              {course?.courseOutput?.course?.numberOfChapters}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
