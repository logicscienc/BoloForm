import React from 'react';
import logo from "../asserts/logo.png";
import { useNavigate } from 'react-router-dom';

const Nav = ({page, isDownloadEnabled}) => {
  const navigate = useNavigate();
  return (
    <div className="w-full border-b border-gray-200 bg-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        
        {/* Logo */}
        <img 
          src={logo} 
          className="h-10 w-10 sm:h-12 sm:w-12 object-contain 
                     scale-[2] sm:scale-[3] md:scale-[4]"
        />

        {/* Button */}
        {page === "welcome" && (
  <button 
    onClick={() => navigate("/workplace")}
    className="rounded-lg border border-gray-400 px-4 py-2 text-gray-700 font-medium 
               hover:bg-gray-100 hover:border-gray-500 hover:text-black active:scale-95 
               transition-all duration-200"
  >
    Try Now
  </button>
)}

{page === "workplace" && (
  <button 
    disabled={!isDownloadEnabled}
    className={`rounded-lg border px-4 py-2 font-medium transition-all duration-200
      ${isDownloadEnabled 
        ? "border-gray-400 text-gray-700 hover:bg-gray-100 hover:border-gray-500 hover:text-black active:scale-95"
        : "border-gray-200 text-gray-400 cursor-not-allowed"
      }`}
  >
    Download
  </button>
)}


      </div>
    </div>
  );
}

export default Nav;



