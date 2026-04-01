"use client";

import { FilePlus, FileUp } from "lucide-react";
import { useState, useCallback } from "react";
import Link from "next/link";

export default function CreatorPanel() {
  const [mouse, setMouse] = useState({ x: -999, y: -999 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouse({ x: -999, y: -999 });
  }, []);

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* === Animated dot background === */}
      <div className="dots-bg absolute inset-0" />

      {/* === Highlighted dots near cursor === */}
      <div
        className="dots-highlight pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage: `radial-gradient(circle 480px at ${mouse.x}px ${mouse.y}px, black 0%, transparent 100%)`,
          maskImage: `radial-gradient(circle 480px at ${mouse.x}px ${mouse.y}px, black 0%, transparent 100%)`,
        }}
      />

      {/* === Card === */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.3)] overflow-hidden">
        {/* Header */}
        <header className="px-8 pt-10 pb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-black/90">
            Kreator CV
          </h1>
          <p className="mt-2 text-sm text-black/40">
            Wybierz sposób rozpoczęcia
          </p>
        </header>

        {/* Divider */}
        <div className="mx-8 h-px bg-black/5" />

        {/* Main */}
        <main className="flex flex-col gap-4 px-8 py-10">
          <Link
            href="/editor"
            className="group flex items-center gap-4 rounded-xl border border-black/[0.06] bg-white px-6 py-5 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:border-black/10 active:scale-[0.99]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black/[0.03]">
              <FilePlus size={20} className="text-black/60" />
            </span>
            <div>
              <span className="block text-base font-semibold text-black/85">
                Stwórz nowe
              </span>
              <span className="block text-sm text-black/40">
                Zacznij od pustego szablonu
              </span>
            </div>
          </Link>

          <button
            className="group flex items-center gap-4 rounded-xl border border-black/[0.06] bg-white px-6 py-5 text-left shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-all hover:shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:border-black/10 active:scale-[0.99]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black/[0.03]">
              <FileUp size={20} className="text-black/60" />
            </span>
            <div>
              <span className="block text-base font-semibold text-black/85">
                Zaimportuj z pliku
              </span>
              <span className="block text-sm text-black/40">
                Wczytaj istniejące CV
              </span>
            </div>
          </button>
        </main>
      </div>
    </div>
  );
}
