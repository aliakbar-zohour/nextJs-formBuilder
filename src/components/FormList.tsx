"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FormBuilder from "./FormBuilder";
import DynamicForm from "./DynamicForm";

export interface Field {
  label: string;
  type: string;
  placeholder: string;
}

export interface FormData {
  id: number;
  fields: Field[];
}

export default function FormList() {
  const [forms, setForms] = useState<FormData[]>([]);
  const [editingForm, setEditingForm] = useState<FormData | null>(null);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const handleSaveForm = (fields: Field[]) => {
    if (editingForm) {
      // ویرایش فرم موجود
      setForms((prev) =>
        prev.map((form) =>
          form.id === editingForm.id ? { ...form, fields } : form
        )
      );
      setEditingForm(null);
    } else {
      // ساخت فرم جدید
      const newForm: FormData = { id: Date.now(), fields };
      setForms((prev) => [...prev, newForm]);
    }
    setIsBuilderOpen(false);
  };

  const handleDeleteForm = (id: number) => {
    setForms((prev) => prev.filter((form) => form.id !== id));
  };

  return (
    <div className="space-y-6">
      <button
        onClick={() => {
          setEditingForm(null);
          setIsBuilderOpen(true);
        }}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md"
      >
        + Create New Form
      </button>

      {/* لیست فرم‌های ساخته‌شده */}
      <div className="space-y-4">
        {forms.map((form) => (
          <div
            key={form.id}
            className="p-4 border rounded-xl bg-white shadow-md space-y-3"
          >
            <DynamicForm
              fields={form.fields}
              formData={{}}
              onChange={() => {}}
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditingForm(form);
                  setIsBuilderOpen(true);
                }}
                className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteForm(form.id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* مودال FormBuilder */}
      <AnimatePresence>
        {isBuilderOpen && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FormBuilder
              initialFields={editingForm?.fields || []}
              onSave={handleSaveForm}
              onClose={() => {
                setIsBuilderOpen(false);
                setEditingForm(null);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
