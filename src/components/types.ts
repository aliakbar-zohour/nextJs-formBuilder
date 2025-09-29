// components/types.ts
export interface Field {
  label: string;
  type: "text" | "number" | "email" | "password" | "textarea";
  placeholder?: string;
}

export interface DynamicFormProps {
  fields: Field[];
  formData: Record<string, string>;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    label: string
  ) => void;
}
