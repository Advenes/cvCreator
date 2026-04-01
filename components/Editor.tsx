"use client";

import { useState } from "react";
import EditorSidebar from "@/components/EditorSidebar";
import EditorForm from "@/components/EditorForm";
import EditorPreview from "@/components/EditorPreview";

export interface CVData {
  personal: {
    name: string;
    position: string;
    email: string;
    phone: string;
    address: string;
  };
  photo: string;
  experience: Array<{
    position: string;
    company: string;
    dateFrom: string;
    dateTo: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    school: string;
    dateFrom: string;
    dateTo: string;
    level: string;
  }>;
  skills: Array<{
    name: string;
    level: string;
  }>;
  languages: Array<{
    name: string;
    level: string;
  }>;
  interests: string[];
  summary: string;
}

export default function Editor() {
  const [activeSection, setActiveSection] = useState("personal");
  const [cvData, setCvData] = useState<CVData>({
    personal: {
      name: "",
      position: "",
      email: "",
      phone: "",
      address: "",
    },
    photo: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    interests: [],
    summary: "",
  });

  return (
    <div className="flex flex-1 overflow-hidden">
      <EditorSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <EditorForm activeSection={activeSection} cvData={cvData} setCvData={setCvData} />
      <EditorPreview cvData={cvData} setCvData={setCvData} />
    </div>
  );
}
