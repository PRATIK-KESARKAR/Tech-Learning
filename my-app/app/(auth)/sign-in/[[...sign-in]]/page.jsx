
"use client";

import React from "react";
import { SignIn } from "@clerk/nextjs";

const Login = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url("/login.png")' }}>
      <div className="max-w-lg w-full bg-white bg-opacity-20 backdrop-blur-sm rounded-lg shadow-lg p-12 pl-14 m-4">
        <SignIn />
      </div>
    </div>
  );
};

export default Login;
