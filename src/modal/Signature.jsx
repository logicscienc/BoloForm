import React, { useRef } from "react";
import SignaturePad from "../components/SignaturePad";

const Signature = ({ onClose, onSave }) => {
  const sigRef = useRef(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg p-4 shadow-lg w-[450px]">
        <h2 className="text-lg font-semibold mb-2">Draw your signature</h2>

        {/* Signature canvas */}
        <SignaturePad ref={sigRef} />

        {/* Buttons */}
        <div className="mt-4 flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
           onClick={() => {
  if (!sigRef.current) {
    console.log("sigRef is null");
    return;
  }

  const signatureBase64 = sigRef.current.getSignature();
  console.log("Signature Base64:", signatureBase64);

  onSave(signatureBase64);
}}

          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signature;



