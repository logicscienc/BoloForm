import React, { useState } from "react";
import Nav from "../components/Nav";
import UploadPdf from "../components/UploadPdf";
import Sidebar from "../components/Sidebar";

const Workplace = () => {
  const [isDownloadEnabled, setIsDownloadEnabled] = useState(false);
  const [fields, setFields] = useState([]);
   const [currentPage, setCurrentPage] = useState(1);

const addField = (type) => {
  setFields(prev => [
    ...prev,
    {
      id: crypto.randomUUID(),
      type,
      page: currentPage,   
      leftPercent: 0.3,
      topPercent: 0.3,
      widthPercent: 0.2,
      heightPercent: 0.08,
    }
  ]);
};




  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Nav page="workplace" isDownloadEnabled={isDownloadEnabled} />

      {/* Main Workspace Area */}
      <div className="flex pt-10 px-4 gap-6 max-w-screen-xl mx-auto">
        {/* Sidebar */}
        <Sidebar addField={addField} />

        {/* PDF / Upload Area */}
        <div className="flex-1">
          <UploadPdf setIsDownloadEnabled={setIsDownloadEnabled} 
           fields={fields} setFields={setFields}   setCurrentPage={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Workplace;


