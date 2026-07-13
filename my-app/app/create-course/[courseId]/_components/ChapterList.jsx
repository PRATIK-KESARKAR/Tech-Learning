import React from "react";
import { FaRegClock } from "react-icons/fa";
import { FaRegCircleCheck } from "react-icons/fa6";
import EditChapters from "./EditChapters";

function ChapterList({ course, refreshData }) {
  return (
    <div>
      <h4 className="mt-6 font-bold text-2xl text-gray-800">Chapters</h4>
      <div className="mt-4 space-y-6">
        {course?.courseOutput?.course?.chapters?.map((chapter, index) => (
          <div key={index} className="border p-6 rounded-lg hover:shadow-blue-500 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-between bg-white">
            <div className="flex gap-6 items-center">
              <h2 className="bg-primary text-white h-12 w-12 rounded-full flex justify-center items-center text-lg">
                {index + 1}
              </h2>
              <div>
                <h2 className="font-semibold text-xl text-gray-800">
                  {chapter.name}
                  <EditChapters course={course} index={index} refreshData={refreshData} />
                </h2>
                <p className="text-md text-gray-600 mt-1">{chapter.about}</p>
                <p className="flex items-center gap-2 text-secondary mt-2">
                  <FaRegClock />
                  {chapter.duration}
                </p>
              </div>
            </div>
            <FaRegCircleCheck className="text-4xl text-gray-300 cursor-pointer hover:text-green-500 transition-colors duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChapterList;
