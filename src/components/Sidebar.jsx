import React, { useState } from 'react'
import { FcSignature } from "react-icons/fc";
import { MdOutlineTextSnippet } from "react-icons/md";
import { BsCalendar2Date } from "react-icons/bs";
import { MdRadioButtonChecked } from "react-icons/md";
import { FaImage } from "react-icons/fa6";
import { FiMenu, FiX } from "react-icons/fi";

const Sidebar = ({ addField }) => {
  const [isOpen, setIsOpen] = useState(true);

  const fields = [
    { name: "Signature", type: "signature", icon: <FcSignature size={24} />, color: "text-blue-500" },
    { name: "Text", type: "text", icon: <MdOutlineTextSnippet size={24} />, color: "text-green-500" },
    { name: "Date", type: "date", icon: <BsCalendar2Date size={24} />, color: "text-purple-500" },
    { name: "Radio", type: "radio", icon: <MdRadioButtonChecked size={24} />, color: "text-red-500" },
    { name: "Image", type: "image", icon: <FaImage size={24} />, color: "text-yellow-500" },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      {!isOpen && (
        <button
          className="sm:hidden fixed top-20 left-4 z-50 p-2 bg-white rounded shadow"
          onClick={() => setIsOpen(true)}
        >
          <FiMenu size={24} />
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed sm:relative top-0 left-0 h-full bg-white border-r border-gray-200 p-4 flex flex-col gap-4
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          w-56 sm:w-56 z-40
        `}
      >
        <h2 className="text-lg font-semibold mb-4">Add Fields</h2>

        {fields.map((field) => (
          <div
            key={field.name}
            onClick={() => addField(field.type)}   // <-- IMPORTANT FIX
            className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:border-gray-400 transition-all"
          >
            <span className={field.color}>{field.icon}</span>
            <span className={`${field.color} font-medium`}>{field.name}</span>
          </div>
        ))}

        <p className="mt-auto text-gray-400 text-sm">
          Tip: Click a field to add it, then drag it onto the PDF.
        </p>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="sm:hidden fixed inset-0 bg-black bg-opacity-20 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;



