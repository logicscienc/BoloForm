import React, { useState } from "react";

const DateModal = ({ field, onSave, onClose }) => {
  const [date, setDate] = useState(field.date || "");

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-80">
        <h2 className="text-lg font-semibold mb-2">Select Date</h2>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-1 rounded w-full mb-4"
        />
        <div className="flex justify-end gap-2">
          <button className="px-3 py-1 bg-gray-300 rounded" onClick={onClose}>
            Cancel
          </button>
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            onClick={() => onSave(date)}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default DateModal;

