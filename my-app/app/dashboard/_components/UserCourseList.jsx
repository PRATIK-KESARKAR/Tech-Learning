"use client"

import { db } from '../../../configs/dbConnect';
import { CourseList } from '../../../configs/dbSchema';
import React, { useEffect, useState, useContext } from 'react';
import CourseCard from './CourseCard';
import { UserCourseListContext } from '../../../app/_context/UserCourseListContext.jsx';
import { useUser } from '@clerk/nextjs'; // Import Clerk's useUser for authentication
import { eq } from 'drizzle-orm';

function UserCourseList() {
  const [courses, setCourses] = useState([]);
  const { userCourseList, setUserCourseList } = useContext(UserCourseListContext);
  const { user, isSignedIn } = useUser(); // Get the logged-in user's info

  useEffect(() => {
    if (isSignedIn && user) {
      getUserCourses(user.emailAddresses[0].emailAddress); // Pass user's email to fetch courses
    }
  }, [isSignedIn, user]);

  const getUserCourses = async (userEmail) => {
    try {
      // Fetch courses where creator_email matches the logged-in user's email
      const result = await db
        .select()
        .from(CourseList)
        .where(eq(CourseList.creator_email, userEmail));

      setCourses(result); // Store the filtered courses in the state
      setUserCourseList(result);
      console.log(result); // Log the fetched courses to the console
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  return (
    <div className="m-10 mt-1">
      <h2 className="font-semibold text-xl mb-5">My AI Courses</h2>
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {courses.length > 0
          ? courses.map((course, index) => (
              <CourseCard key={index} course={course} refreshData={() => getUserCourses(user.emailAddresses[0].emailAddress)} />
            ))
          : [1, 2, 3, 4, 5].map((item, index) => (
              <div key={index} className="w-full mt-5 bg-slate-300 animate-pulse rounded-lg h-[200px]"></div>
            ))}
      </div>
    </div>
  );
}

export default UserCourseList;
