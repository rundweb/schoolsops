import React from "react";
import MenuComponents from "../components/MenuComponents";

// icons
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import DashboardCard from "../components/DashboardCard";
import StudentChart from "../components/StudentChart";
import ClassChart from "../components/ClassChart";

const Dashboard = () => {
  return (
    <div className="font-inter bg-blue-50 w-full flex relative">
      {/* sidebar */}
      <div className="w-20 xl:w-60 bg-linear-to-r from-blue-500 to-indigo-500 h-screen p-4 flex flex-col gap-8 fixed top-0 left-0 z-10">
        <div className="py-6 flex items-center border-b border-white">
          <h1 className="text-white font-bold text-4xl hidden xl:block">SchoolOps.</h1>
          <h1 className="text-white font-bold text-4xl block xl:hidden">Sc</h1>
        </div>
        <div>
          <MenuComponents />
        </div>
      </div>
      <div className="w-20 p-6 xl:p-0 xl:w-72">

      </div>
      {/* dashboard */}
      <div className="p-4 w-full flex flex-col gap-4 xl:gap-6">
        <div className="w-full bg-white shadow-md rounded-xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="relative">
            <input
              type="search"
              placeholder="Search here..."
              className="text-sm bg-blue-50 p-2.5 pl-3.5 pr-10 rounded-md w-52 sm:w-64 text-gray-600 outline-blue-400 shadow border-white border"
            />
            <div className="absolute right-3.5 top-2/4 -translate-y-2/4 text-gray-400 text-xl tracking-wide">
              <FiSearch />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-blue-50 h-12 w-12 sm:h-14 sm:w-14 rounded-full flex items-center justify-center border-white border-4 shadow">
              <h1 className="font-bold text-blue-400 text-lg sm:text-2xl">A</h1>
            </div>
            <div className="hidden sm:flex flex-col gap-1.5">
              <h2 className="text-gray-600 text-base font-medium">
                Admin SchoolOps
              </h2>
              <h3 className="text-xs text-gray-600 tracking-wide">
                Super Admin
              </h3>
            </div>
          </div>
        </div>
        <div className="bg-linear-to-r from-blue-500 to-indigo-500 p-6 flex flex-col lg:flex-row lg:items-center gap-6 lg:justify-between rounded-xl shadow-md">
          <div className="flex flex-col gap-2.5">
            <h1 className="font-semibold text-white tracking-wide text-3xl">
              Hello Admin!
            </h1>
            <p className="text-white/80 text-sm tracking-wide">
              Wishing you a healthy and happy day!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              to={""}
              className="flex items-center justify-center gap-2 border-white border-2 p-2.5 px-4 rounded-full text-xs sm:text-sm font-medium text-white hover:border-blue-700 hover:bg-blue-700 duration-300 ease-in transition-all"
            >
              <IoMdAdd className="text-lg" />
              Add New Student
            </Link>
            <Link
              to={""}
              className="flex items-center justify-center gap-2 border-blue-700 shadow-md border-2 bg-blue-700 p-2.5 px-4 rounded-full text-xs sm:text-sm font-medium text-white hover:border-white hover:bg-transparent duration-300 ease-in-out transition-all"
            >
              <IoMdAdd className="text-lg" />
              Add New Classes
            </Link>
          </div>
        </div>
        <div>
          <DashboardCard />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-6">
          <StudentChart/>
          <ClassChart/>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
