import React, { useState } from "react";

const RadioModal = ({ field, onSave, onClose }) => {
  const [checked, setChecked] = useState(field.checked || false);
  const [label, setLabel] = useState(field.placeholder || "Option");

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-80">
        <h2 className="text-lg font-semibold mb-4">Edit Option</h2>

        {/* Label text */}
        <input
          className="w-full border p-2 rounded mb-3"
          placeholder="Option label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />

        {/* Checkbox */}
        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          Preview
        </label>

        <div className="flex justify-end gap-2">
          <button
            className="px-3 py-1 bg-gray-300 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            onClick={() => onSave({ checked, placeholder: label })}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default RadioModal;


