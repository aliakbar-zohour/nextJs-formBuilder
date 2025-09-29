import FormBuilder from "@/components/FormBuilder";
import FormList from "@/components/FormList";
import Image from "next/image";

export default function Home() {
  return (
    <main className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Form Manager</h1>
      <FormList />
    </main>
  );
}
