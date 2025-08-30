import React from "react";
import { FaSearch, FaSlidersH, FaBell } from "react-icons/fa";

const Header = () => {
  return (
    
    <div className="p-4 flex justify-between items-center bg-[#E6ECEA] shadow-md shadow-black/25">
      {/* Left Section - Welcome Message */}
      <div>
        <h1 className="text-2xl font-bold">Welcome to Plants</h1>
        <p className="text-gray-600">Hello Lakshmi, Welcome back!</p>
      </div>

      {/* Right Section - Search Bar, Notification, Profile */}
      <div className="flex items-center space-x-4 gap-5">
        {/* Search Bar */}
        <div className="relative flex items-center bg-[#DEDEDE] rounded-full px-4 py-2 gap-10">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none ml-2 placeholder-gray-500 w-32 sm:w-64"
          />
          <FaSlidersH className="text-gray-500 ml-2 cursor-pointer" />
        </div>

        {/* Notification Icon */}
        <button className="p-2 bg-white rounded-lg shadow hover:bg-gray-200">
          <FaBell className="w-6 h-6 text-black" />
        </button>

        {/* User Profile Image */}
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="User Profile"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </div>
  );
};

export default Header;
