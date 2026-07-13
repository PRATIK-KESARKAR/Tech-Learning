"use client";

import React, { useState } from 'react';
import Sidebar from './_components/Sidebar';
import Header from './_components/Header';
import AddCourse from './_components/AddCourse';
import UserCourseList from './_components/UserCourseList';
import { UserCourseListContext } from '../_context/UserCourseListContext';

function Dashboardlayout({ children }) {
  const [userCourseList, setUserCourseList] = useState([]);

  return (
      <UserCourseListContext.Provider value={{userCourseList, setUserCourseList}}>
      <div className='bg-blue-50 min-h-screen'>
        <div className='md:w-64 hidden md:block'>
          <Sidebar />
        </div>

        <div className='md:ml-64'>
          <Header />
          <AddCourse />
          <UserCourseList />
          <div className='p-5'>
            {children}
          </div>
        </div>
      </div>
      </UserCourseListContext.Provider>
  );
}

export default Dashboardlayout;
