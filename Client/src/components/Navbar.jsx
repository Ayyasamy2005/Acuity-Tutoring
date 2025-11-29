import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; 
import {useNavigate} from 'react-router-dom'// Update path if needed

const Navbar = () => {
  const navigate=useNavigate();
  return (
    <div className="bg-gray-900 z-50 w-full py-3 fixed top-0 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        {/* Logo and Site Name */}
        <Link to="/">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Acuity Logo"
              className="h-14 w-14 object-contain mt-1"
            />
            <span className="text-gray-300 text-2xl font-bold leading-none">
              Acuity Tutoring Hub
            </span>
          </div>
        </Link>

        {/* Nav Links */}
        <nav>
          <ul className="flex gap-6 sm:gap-8 text-lg sm:text-xl font-semibold text-white">
            <Link to="/">
              <li className="cursor-pointer hover:text-gray-400">Home</li>
            </Link> 
            <Link to="/about">
              <li className="cursor-pointer hover:text-gray-400">About</li>
            </Link>
            <Link to="/plans">
              <li className="cursor-pointer hover:text-gray-400">Activity</li>
            </Link>
            <Link to="/courses">
              <li className="cursor-pointer hover:text-gray-400">Courses</li>
            </Link>
           
            <Link to="/Contact">
              <li className="cursor-pointer hover:text-gray-400">Contact</li>
            </Link>

            {<Link to="/Login">
              <li className="cursor-pointer hover:text-gray-400">Login</li>
            </Link> }
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
