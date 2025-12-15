import React, { useState } from "react";
import Nav from "../components/Nav";
import UploadPdf from "../components/UploadPdf";
import Sidebar from "../components/Sidebar";
import Signature from "../modal/Signature";
import TextModal from "../modal/Text";
import ImageModal from "../modal/Image";
import DateModal from "../modal/Date";
import RadioModal from "../modal/Checkbox";

const Workplace = () => {
  const [isDownloadEnabled, setIsDownloadEnabled] = useState(false);
  const [fields, setFields] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  // State to manage which field is being edited
  const [editingField, setEditingField] = useState(null);

  const addField = (type) => {
    setFields((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        type,
        page: currentPage,
        leftPercent: 0.3,
        topPercent: 0.3,
        widthPercent: 0.2,
        heightPercent: 0.08,
        signatureBase64: "", 
        text: "",            
        imageUrl: "",        
        date: "",            
        checked: false,      
      },
    ]);
  };

  
  const handleEditField = (fieldId) => {
     console.log("Editing fieldId:", fieldId);
  console.log("Current fields:", fields);
    const field = fields.find((f) => f.id === fieldId);
     console.log("Found field:", field);
    if (field) setEditingField(field);
  };

  
  const handleSaveField = (updatedData) => {
    setFields((prev) =>
      prev.map((f) =>
        f.id === editingField.id
          ? { ...f, ...updatedData }
          : f
      )
    );
    setEditingField(null);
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
          <UploadPdf
            setIsDownloadEnabled={setIsDownloadEnabled}
            fields={fields}
            setFields={setFields}
            setCurrentPage={setCurrentPage}
            onEditSignature={handleEditField} 
          />
        </div>
      </div>

      {/* Modals */}
      {editingField && editingField.type === "signature" && (
        <Signature
          field={editingField}
          onClose={() => setEditingField(null)}
          onSave={(sigBase64) => handleSaveField({ signatureBase64: sigBase64 })}
        />
      )}

      {editingField && editingField.type === "text" && (
        <TextModal
          field={editingField}
          onClose={() => setEditingField(null)}
          onSave={(text) => handleSaveField({ text })}
        />
      )}

      {editingField && editingField.type === "image" && (
        <ImageModal
          field={editingField}
          onClose={() => setEditingField(null)}
          onSave={(imageUrl) => handleSaveField({ imageUrl })}
        />
      )}

      {editingField && editingField.type === "date" && (
        <DateModal
          field={editingField}
          onClose={() => setEditingField(null)}
          onSave={(date) => handleSaveField({ date })}
        />
      )}

      {editingField && editingField.type === "radio" && (
        <RadioModal
          field={editingField}
          onClose={() => setEditingField(null)}
          onSave={(checked) => handleSaveField({ checked })}
        />
      )}
    </div>
  );
};

export default Workplace; 






