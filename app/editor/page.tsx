"use client";

import Editor from "@/components/Editor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { exportCVToPDF } from "@/lib/exportPdf";

export default function EditorPage() {
  const cvPreviewRef = useRef<HTMLDivElement>(null);

  const handleExportPDF = async () => {
    if (!cvPreviewRef.current) {
      alert('Brak podglądu CV do eksportowania');
      return;
    }
    
    // Get name from input if available, otherwise use default
    const nameElement = cvPreviewRef.current.querySelector('h2');
    const fileName = nameElement?.textContent?.trim() || 'CV';
    
    await exportCVToPDF(cvPreviewRef.current, `${fileName}.pdf`);
  };

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* ── Header ─────────────────────────────────────── */}
      <header className="flex items-center justify-between border-b border-black/[0.06] px-6 py-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-black/[0.03] transition-colors hover:bg-black/[0.06]"
          >
            <ArrowLeft size={16} className="text-black/60" />
          </Link>
          <h1 className="text-lg font-bold tracking-tight text-black/90">
            CV Creator
          </h1>
        </div>

        <button 
          onClick={handleExportPDF}
          className="rounded-xl border border-black/[0.06] bg-white px-5 py-2 text-sm font-semibold text-black/85 shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:border-black/10 active:scale-[0.99]"
        >
          Eksportuj PDF
        </button>
      </header>

      {/* ── Body: sidebar + preview ────────────────────── */}
      <Editor cvPreviewRef={cvPreviewRef} />
    </div>
  );
}
