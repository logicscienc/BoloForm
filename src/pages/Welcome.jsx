import React from 'react';
import Nav from '../components/Nav';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full min-h-screen bg-white flex flex-col">
      <Nav page="welcome"/>

      {/* Main Section */}
      <div className="flex-grow flex flex-col justify-center items-center text-center px-4 sm:px-6">
        
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-black text-center">
  <span className="block">
    Everything you need to <span className="text-gray-700">sign</span>
  </span>
  <span className="block">
    and <span className="text-gray-700">automate</span> digital documents
  </span>
</h1>


        {/* Subheading */}
        <p className="mt-6 text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl">
          Get documents signed and approved faster than ever. Built for HR teams, SMEs, and schools — 
          with no document limits, no signer restrictions, and no hidden fees.
        </p>

        {/* Button */}
        <button 
        onClick={() => navigate("/workplace")}
          className="mt-10 rounded-lg border border-gray-400 px-6 py-3 
                     text-gray-700 font-medium 
                     hover:bg-gray-100 hover:border-gray-500 hover:text-black 
                     active:scale-95 
                     transition-all duration-200"
        >
          Try Now
        </button>
      </div>
    </div>
  );
}

export default Welcome;


