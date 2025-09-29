"use client";

import { useState } from "react";
import DynamicForm from "./DynamicForm";
import { Field } from "./types";

interface RealFormProps {
  fields: Field[];
  onEdit: () => void;
  onDelete: () => void;
}

export default function RealForm({ fields, onEdit, onDelete }: RealFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    label: string
  ) => {
    setFormData({ ...formData, [label]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted RealForm Data:", formData);
  };

  const handleCancel = () => {
    setFormData({});
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 w-[400px] relative">
      {/* کنترل‌های ادیت/حذف */}
      <div className="absolute top-3 right-3 flex gap-2">
        <button
          onClick={onEdit}
          className="px-2 py-1 bg-yellow-500 text-white text-sm rounded-md"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="px-2 py-1 bg-red-600 text-white text-sm rounded-md"
        >
          Delete
        </button>
      </div>

      <h3 className="text-lg font-bold mb-4">Generated Form</h3>
      <DynamicForm
        fields={fields}
        formData={formData}
        onChange={handleChange}
      />
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={handleCancel}
          className="px-4 py-2 bg-gray-400 text-white rounded-lg"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
