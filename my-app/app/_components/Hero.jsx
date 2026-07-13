"use client";

import React from "react";
import { useAuth } from "@clerk/nextjs"; // Import useAuth from Clerk

export const Hero = () => {
  const { user } = useAuth(); // Get the authenticated user

  return (
    <div className="overflow-hidden"> {/* Wrap in a div to hide overflow */}
      <section
        className="relative h-[calc(100vh-80px)] bg-cover bg-center bg-fixed mt-[-2px]"
        style={{ backgroundImage: 'url("/hero-background.jpg")' }}
      >
        {/* Blackish Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-800 to-black opacity-80"></div>
        
        <div className="relative flex items-center justify-center h-full mx-auto max-w-screen-xl px-4 lg:px-8 text-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fadeInUp">
              AI and ML-based Learning Management System
            </h1>
            <strong className="block text-2xl md:text-3xl lg:text-4xl font-extrabold text-blue-300 mb-6 animate-pulse delay-200">
              Custom Learning Paths and much more...
            </strong>
            <p className="text-gray-300 text-base md:text-lg lg:text-xl max-w-md mx-auto mb-8 animate-fadeInUp delay-400">
              Unlock a personalized learning experience driven by the latest in
              AI and Machine Learning technologies.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                className="inline-block bg-gradient-to-r from-purple-600 to-blue-500 text-white hover:bg-purple-700 font-semibold rounded-lg px-10 py-2 text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300 animate-fadeInUp delay-600"
                href={{user} ? "/dashboard" : "/sign-in"} // Conditionally set href
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }

        .delay-600 {
          animation-delay: 0.6s;
        }

        /* Hide scrollbar */
        .overflow-hidden::-webkit-scrollbar {
          display: none;
        }

        /* Hide scrollbar for all browsers */
        .overflow-hidden {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
};
