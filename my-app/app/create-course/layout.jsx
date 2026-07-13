// layout.jsx

"use client";
import Image from "next/image";
import React, { useState } from "react";
import UserInputContext from "../_context/UserInputContext";

function CreateCourseLayout({ children }) {
  const [userCourseInput, setUserCourseInput] = useState({});

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 custom-scrollbar">
      <UserInputContext.Provider value={[userCourseInput, setUserCourseInput]}>
        <>
          <div className="flex justify-center items-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 h-20 shadow-md relative">
            <Image src="/logo.png" width={50} height={50} alt="Logo" className="rounded-full border-4 border-blue-500"/>
            <h1 className="pl-2 font-serif font-bold text-xl tracking-wide text-white">Tech Learning</h1>
          </div>
          <div className="p-6">
            {children}
          </div>
        </>
      </UserInputContext.Provider>
    </div>
  );
}

export default CreateCourseLayout;
