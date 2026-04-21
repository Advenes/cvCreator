"use client";

import { useState, useRef, RefObject } from "react";
import EditorSidebar from "@/components/EditorSidebar";
import EditorForm from "@/components/EditorForm";
import EditorPreview from "@/components/EditorPreview";

interface EditorProps {
  cvPreviewRef?: RefObject<HTMLDivElement | null>;
}

export interface CVData {
  personal: {
    name: string;
    position: string;
    email: string;
    phone: string;
    address: string;
    linkedin: string;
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
  theme: string;
  interests: string[];
  summary: string;
}

export default function Editor({ cvPreviewRef }: EditorProps) {
  const [activeSection, setActiveSection] = useState("personal");
  const defaultRef = useRef<HTMLDivElement>(null);
  const ref = cvPreviewRef || defaultRef;
  const [cvData, setCvData] = useState<CVData>({
    personal: {
      name: "",
      position: "",
      email: "",
      phone: "",
      address: "",
      linkedin: "",
    },
    photo: "",
    experience: [],
    education: [],
    skills: [],
    languages: [],
    interests: [],
    summary: "",
    theme: "",
  });

  return (
    <div className="flex flex-1 overflow-hidden">
      <EditorSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <EditorForm activeSection={activeSection} cvData={cvData} setCvData={setCvData} />
      <EditorPreview ref={ref} cvData={cvData} setCvData={setCvData} />
    </div>
  );
}
