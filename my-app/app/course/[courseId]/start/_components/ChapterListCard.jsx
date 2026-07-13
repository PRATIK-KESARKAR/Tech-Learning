import Link from 'next/link';
import React from 'react';
import { FaRegClock } from "react-icons/fa";
import { Button } from '../../../../../components/ui/button';

function ChapterListCard({ chapter, index }) {
  return (
    <div>
        <div className="grid grid-cols-5 p-3 items-center border-b-2 border-gray-200 hover:bg-gray-50 transition duration-300 shadow-md">
          <div>
            <h2 className="p-1 h-8 w-8 text-center bg-blue-600 text-white rounded-full">
              {index + 1}
            </h2>
          </div>
          <div className="col-span-4">
            <h2 className="font-semibold text-[15px] text-gray-800">
              {chapter?.name}
            </h2>
            <h2 className="flex items-center gap-2 text-sm text-blue-600">
              <FaRegClock />
              {chapter?.duration}
            </h2>
          </div>
        </div>
    </div>
  );
}

export default ChapterListCard;
