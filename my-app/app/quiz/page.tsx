"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { HiOutlineHome } from "react-icons/hi";
import { HiOutlinePower } from "react-icons/hi2";
import { TbCalendarEvent } from "react-icons/tb";
import { FaRegCheckSquare, FaRocketchat } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import FrontPage from "./_components/FrontPage";
import { useClerk, useUser } from "@clerk/clerk-react";
import { db } from "../../configs/dbConnect";
import { Users } from "../../configs/dbSchema";
import { eq } from "drizzle-orm";
import Cookies from "js-cookie";
import { MdOutlineInterpreterMode } from "react-icons/md";

const Page = () => {
  const { signOut } = useClerk();
    // const { userCourseList } = useContext(UserCourseListContext);
    const { isSignedIn, user } = useUser();
    const path = usePathname();
  
    const [lastLoginTime, setLastLoginTime] = useState("00:00:00"); // For last login display
    const [stopwatchTime, setStopwatchTime] = useState("00:00:00"); // For tracking time spent
  
    // Helper function to format time
    const formatTime = (seconds) => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };
  
    // Update the last login time in the database
    const updateLastLoginTime = async (userEmail) => {
      try {
        const now = new Date().toISOString();
        await db.update(Users)
          .set({ last_login: now })
          .where(eq(Users.email, userEmail))
          .execute();
        console.log("Last login time updated successfully");
      } catch (error) {
        console.error("Error updating last login time:", error);
      }
    };
  
    // Fetch the last login time from the database and set it in a cookie
    const fetchLastLoginTime = async () => {
      if (user) {
        try {
          const userEmail = user.emailAddresses[0].emailAddress;
          const userRecord = await db
            .select()
            .from(Users)
            .where(eq(Users.email, userEmail))
            .execute();
  
            if (userRecord.length > 0) {
              const lastLogin = new Date(userRecord[0].last_login);
              const lastLoginFormatted = `${String(lastLogin.getHours()).padStart(2, '0')}:${String(lastLogin.getMinutes()).padStart(2, '0')}:${String(lastLogin.getSeconds()).padStart(2, '0')}`;
              setLastLoginTime(lastLoginFormatted);
              Cookies.set(`lastLogin_${userEmail}`, lastLoginFormatted); // Store in user-specific cookie
            } else {
              console.log("No last login time found for the user.");
            }
    
        } catch (error) {
          console.error("Error fetching last login time:", error);
        }
      }
    };
  
    // Start the stopwatch and save time spent in cookies
    useEffect(() => {
      if (isSignedIn && user) {
        const userEmail = user.emailAddresses[0].emailAddress;
        fetchLastLoginTime();
        updateLastLoginTime(userEmail); // Call this function to update the `last_login` field
  
        // Initialize stopwatch
        const savedTime = parseInt(Cookies.get(`timeSpent_${userEmail}`) || "0", 10);
        let seconds = savedTime;
  
        const intervalId = setInterval(() => {
          seconds++;
          Cookies.set(`timeSpent_${userEmail}`, seconds); // Save time in cookies
          setStopwatchTime(formatTime(seconds));
        }, 1000);
  
        return () => clearInterval(intervalId);
      }
    }, [isSignedIn, user]);
  
    const resetStopwatchOnLogout = () => {
      if (user) {
        const userEmail = user.emailAddresses[0].emailAddress;
        Cookies.remove(`timeSpent_${userEmail}`); // Clear user-specific time spent cookie
      }
    };
    const router = useRouter();
  
    const handleGoBack = () => {
      router.replace("/dashboard");
    };

  const Menu = [
   {
             id: 1,
             name: "Home",
             icon: <HiOutlineHome />,
             path: "/dashboard",
           },
           {
             id: 2,
             name: "Calendar of Events",
             icon: <TbCalendarEvent />,
             path: "/calender-of-events",
           },
           {
             id: 3,
             name: "Quiz",
             icon : <FaRegCheckSquare />,
             path : "/quiz" ,
           },
           {
             id: 4,
             name: "Chat",
             icon : <FaRocketchat />,
             path : "/chat/socket/app/src/app"
           },
           {
             id:5,
             name: "Interview",
             icon : <MdOutlineInterpreterMode />,
             path : "/interview"
           },
           {
             id: 6,
             name: "Logout",
             icon: <HiOutlinePower />,
             path: "/",
             action: () => {
               resetStopwatchOnLogout();
               signOut({ redirectUrl: "/" });
             },
           },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="fixed h-full md:w-64 p-6 shadow-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="flex items-center mb-6">
          <Image
            src="/logo.png"
            width={50}
            height={50}
            alt="Logo"
            className="rounded-full border-4 border-blue-500"
          />
          <h2 className="pl-3 font-serif font-bold text-xl tracking-wide">
            Tech Learning
          </h2>
        </div>
        <hr className="my-4 border-gray-700" />

        <ul className="space-y-2">
          {Menu.map((item) => (
            <li key={item.id}>
              <Link href={item.path} replace>
                <div
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors duration-300 cursor-pointer ${
                    item.path === path
                      ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg"
                      : "hover:bg-gray-700"
                  }`}
                >
                  <div className="text-2xl">{item.icon}</div>
                  <h2 className="text-md font-medium">{item.name}</h2>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="absolute bottom-10 w-[80%]">
          <h2 className="font-semibold pl-10">Last Login Time</h2>
          <p className="text-gray-500 pl-16">{lastLoginTime}</p>

          <h2 className="font-semibold pl-[3.2rem]">Time Spent</h2>
          <p className="text-gray-500 pl-[4rem] mb-2">{stopwatchTime}</p>

          {/* <Progress value={(userCourseList?.length / 5) * 100} />
          <h2 className="text-sm mx-4 mt-2 text-gray-300">Percentage of Completion</h2>
          <h2 className="text-sm mx-7 text-gray-300">
            {userCourseList?.length} course{userCourseList?.length > 1 ? "s" : ""} under study
          </h2> */}
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 max-w-full flex flex-col items-center justify-start max-h-full m-0 bg-blue-100">
        <FrontPage />
        {/* <button
          onClick={handleGoBack}
          className="fixed bottom-5 left-10 p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-4 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 hover:scale-105"
        >
          Back to Dashboard
        </button> */}
      </div>
    </div>
  );
};

export default Page;
