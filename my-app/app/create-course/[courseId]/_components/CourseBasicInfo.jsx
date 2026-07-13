import { Button } from "../../../../components/ui/button";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { HiOutlinePuzzlePiece } from "react-icons/hi2";
import EditCourseBasicInfo from "./EditCourseBasicInfo";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "../../../../configs/firebaseConfig";
import { db } from "../../../../configs/dbConnect";
import { CourseList } from "../../../../configs/dbSchema";
import { eq } from "drizzle-orm";
import Link from "next/link";

function CourseBasicInfo({ course, refreshData }) {
  const [selectedFile, setSelectedFile] = useState();

  useEffect(() => {
    setSelectedFile(course?.courseBanner);
  }, [course]);

  const onFileSelected = async (event) => {
    const file = event.target.files[0];
    setSelectedFile(URL.createObjectURL(file));
    const fileName = Date.now() + ".jpg";
    const storageRef = ref(storage, "ai-course/" + fileName);
    await uploadBytes(storageRef, file).then(() => {
      getDownloadURL(storageRef).then(async (downloadUrl) => {
        await db.update(CourseList).set({
          courseBanner: downloadUrl,
        }).where(eq(CourseList?.id, course?.id));
      });
    });
  };

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <div className="p-10 border rounded-xl shadow-lg mt-5 bg-white hover:shadow-blue-500 hover:shadow-2xl transition-shadow duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col justify-center">
          <h2 className="font-bold text-2xl text-gray-800">
            {course?.courseOutput?.course?.name}
            <EditCourseBasicInfo course={course} refreshData={refreshData} />
          </h2>
          <p className="text-md text-gray-600 mt-4">
            {course?.courseOutput?.course?.description}
          </p>
          <h2 className="font-semibold mt-4 flex gap-2 items-center text-secondary">
            <HiOutlinePuzzlePiece className="text-xl" />
            {course?.category}
          </h2>
          {(currentUrl.includes(`/course/${course?.courseId}`) || currentUrl.includes(`/create-course/${course?.courseId}/finish`)) && (
            <Link href={`/course/${course?.courseId}/start`}>
              <Button className="bg-gradient-to-r from-blue-400 to-blue-600 text-white w-full mt-6 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                Start Course
              </Button>
            </Link>
          )}
        </div>
        <div className="relative">
          <label htmlFor="upload-image" className="cursor-pointer">
            <Image
              src={selectedFile ? selectedFile : "/placeholder.png"}
              width={600}
              height={300}
              className="w-full rounded-xl h-[250px] object-cover"
              quality={100}
            />
            <input type="file" id="upload-image" className="opacity-0 absolute inset-0" onChange={onFileSelected} />
          </label>
        </div>
      </div>
    </div>
  );
}

export default CourseBasicInfo;
