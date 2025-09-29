"use client";

import React from "react";
import { DynamicFormProps } from "./types";

export default function DynamicForm({
  fields,
  formData,
  onChange,
}: DynamicFormProps) {
  return (
    <form className="space-y-3">
      {fields.map((field, idx) => (
        <div key={idx}>
          <label className="block text-sm font-medium mb-1">
            {field.label}
          </label>
          {field.type === "textarea" ? (
            <textarea
              placeholder={field.placeholder}
              value={formData[field.label] || ""}
              onChange={(e) => onChange(e, field.label)}
              className="w-full border rounded-lg px-3 py-2 h-24"
            />
          ) : (
            <input
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.label] || ""}
              onChange={(e) => onChange(e, field.label)}
              className="w-full border rounded-lg px-3 py-2"
            />
          )}
        </div>
      ))}
    </form>
  );
}
