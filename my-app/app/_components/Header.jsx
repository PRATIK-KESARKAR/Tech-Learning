"use client";

import React from 'react';
import Image from 'next/image';

import Link from 'next/link';
import { useAuth } from "@clerk/nextjs"; // Import useAuth from Clerk


export const Header = () => {
  const { user } = useAuth(); // Get the authenticated user

  return (
    <div className='w-full flex items-center justify-between p-4 inset-0 bg-gradient-to-r from-black via-gray-800 to-black opacity-80'>
      {/* Left side: Logo and Name */}
      <div className='flex items-center'>
        <Image src={"/logo.png"} width={50} height={50} alt="Logo" className="rounded-full border-4 border-blue-500" />
        <h1 className='font-bold text-2xl ml-3 text-white transition-colors duration-300'>
          Tech Learning
        </h1>
      </div>

      {/* Right side: Button */}
      <div className='flex items-center'>
        
          <a className="ml-4 bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:bg-purple-700 transition-colors duration-300 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring active:bg-blue-600 transform hover:scale-105 p-2" href={{user} ? "/dashboard" : "/sign-in"}>
            Get Started
          </a>
        
      </div>
    </div>
  );
};
