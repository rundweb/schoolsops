import React from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="font-inter flex items-center justify-center h-screen w-full p-8 bg-blue-50">
      <div className="bg-white px-8 py-10 rounded-3xl shadow max-w-md w-full flex flex-col gap-4">
        <h1 className="text-center text-blue-600 font-bold tracking-wide text-4xl">
          SchoolOps
        </h1>
        <p className="text-center text-sm tracking-wide text-gray-400 ">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, libero.
        </p>
        <form action="" className="flex flex-col gap-4 w-full">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="Username"
              className="text-sm text-gray-800 tracking-wide"
            >
              Username
            </label>
            <input
              type="text"
              required
              placeholder="Username"
              className="bg-blue-50 text-sm p-2.5 rounded-lg px-3.5 text-gray-800  outline-blue-600 tracking-wide"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="Password"
              className="text-sm text-gray-800 tracking-wide"
            >
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Password"
              className="bg-blue-50 text-sm p-2.5 rounded-lg px-3.5 text-gray-800 outline-blue-600 tracking-wide"
            />
          </div>
          <Link to={"/dashboard"} className="bg-blue-600 p-2.5 text-sm rounded-lg text-white text-center font-medium mt-2">Login</Link>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
