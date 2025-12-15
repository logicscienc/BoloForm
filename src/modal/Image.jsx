import React, { useState } from "react";

const ImageModal = ({ field, onSave, onClose }) => {
  const [preview, setPreview] = useState(field.imageUrl || "");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/jpg"].includes(file.type)) {
      alert("Only JPG, JPEG, PNG allowed");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-lg font-semibold mb-4">Upload Image</h2>

        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleFileChange}
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="mt-4 max-h-40 mx-auto border"
          />
        )}

        <div className="flex justify-end gap-2 mt-4">
          <button
            className="px-3 py-1 bg-gray-300 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            onClick={() => onSave(preview)}
            disabled={!preview}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;

