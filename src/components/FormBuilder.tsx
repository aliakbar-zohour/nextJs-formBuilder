"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Field } from "./FormList";

interface FormBuilderProps {
  initialFields?: Field[];
  onSave: (fields: Field[]) => void;
  onClose: () => void;
}

interface SortableItemProps {
  id: string;
  children: React.ReactNode;
}

function SortableItem({ id, children }: SortableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-3 border rounded-md bg-gray-50 shadow-sm"
    >
      {children}
    </div>
  );
}

export default function FormBuilder({
  initialFields = [],
  onSave,
  onClose,
}: FormBuilderProps) {
  const [fields, setFields] = useState<Field[]>(
    initialFields.map((f, idx) => ({ ...f, id: f.id ?? String(idx) }))
  );
  const [newField, setNewField] = useState<Field>({
    id: String(Date.now()),
    label: "",
    type: "text",
    placeholder: "",
  });
  const [isFieldCreatorOpen, setIsFieldCreatorOpen] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleAddField = () => {
    setFields([...fields, { ...newField, id: String(Date.now()) }]);
    setNewField({ id: "", label: "", type: "text", placeholder: "" });
    setIsFieldCreatorOpen(false);
  };

  const handleFieldChange = (
    index: number,
    key: keyof Field,
    value: string
  ) => {
    const updatedFields = [...fields];
    updatedFields[index][key] = value;
    setFields(updatedFields);
  };

  const handleDeleteField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    onSave(fields);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = fields.findIndex((f) => f.id === active.id);
      const newIndex = fields.findIndex((f) => f.id === over.id);

      setFields((items) => arrayMove(items, oldIndex, newIndex));
    }
  };

  return (
    <motion.div
      className="bg-white rounded-2xl p-6 w-[500px] h-[40rem] overflow-auto shadow-xl"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
    >
      <h2 className="text-xl font-bold mb-4">Form Builder</h2>

      {/* لیست فیلدها با قابلیت Drag & Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={fields.map((f) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 mb-4">
            {fields.map((f, idx) => (
              <SortableItem key={f.id} id={f.id}>
                <div className="space-y-2">
                  <input
                    type="text"
                    value={f.label}
                    onChange={(e) =>
                      handleFieldChange(idx, "label", e.target.value)
                    }
                    placeholder="Label"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <select
                    value={f.type}
                    onChange={(e) =>
                      handleFieldChange(idx, "type", e.target.value)
                    }
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="text">Text</option>
                    <option value="number">Number</option>
                    <option value="email">Email</option>
                    <option value="password">Password</option>
                    <option value="textarea">Textarea</option>
                  </select>
                  <input
                    type="text"
                    value={f.placeholder}
                    onChange={(e) =>
                      handleFieldChange(idx, "placeholder", e.target.value)
                    }
                    placeholder="Placeholder"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                  <button
                    onClick={() => handleDeleteField(idx)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md text-xs"
                  >
                    Delete
                  </button>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <div className="flex justify-between mt-6">
        <button
          onClick={() => setIsFieldCreatorOpen(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-lg"
        >
          + New Field
        </button>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Save
          </button>
        </div>
      </div>

      {/* مودال ساخت فیلد جدید */}
      {isFieldCreatorOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-2xl p-6 w-[400px] shadow-xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <h2 className="text-lg font-bold mb-4">Add New Field</h2>

            <input
              type="text"
              placeholder="Label"
              className="w-full border rounded-lg px-3 py-2 mb-3"
              value={newField.label}
              onChange={(e) =>
                setNewField({ ...newField, label: e.target.value })
              }
            />

            <select
              className="w-full border rounded-lg px-3 py-2 mb-3"
              value={newField.type}
              onChange={(e) =>
                setNewField({ ...newField, type: e.target.value })
              }
            >
              <option value="text">Text</option>
              <option value="number">Number</option>
              <option value="email">Email</option>
              <option value="password">Password</option>
              <option value="textarea">Textarea</option>
            </select>

            <input
              type="text"
              placeholder="Placeholder"
              className="w-full border rounded-lg px-3 py-2 mb-3"
              value={newField.placeholder}
              onChange={(e) =>
                setNewField({ ...newField, placeholder: e.target.value })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsFieldCreatorOpen(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleAddField}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Add
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
