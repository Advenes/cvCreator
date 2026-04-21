"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useTheme } from "@/contexts/ThemeContext";
import { blueTheme } from "@/lib/themes";

export default function CreatorPanel() {
  const [mouse, setMouse] = useState({ x: -999, y: -999 });
  const { setTheme } = useTheme();

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouse({ x: -999, y: -999 });
  }, []);

  const handleUseTheme = () => {
    setTheme('blue');
  };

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
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.3)] overflow-hidden">
        {/* Header */}
        <header className="px-8 pt-10 pb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-black/90">
            Kreator CV
          </h1>
          <p className="mt-2 text-sm text-black/40">
            Wybierz motyw szablonu
          </p>
        </header>

        {/* Divider */}
        <div className="mx-8 h-px bg-black/5" />

        {/* Main */}
        <main className="p-8">
          <div className="grid grid-cols-1 gap-6">
            {/* Blue Theme Card */}
            <div className="rounded-xl border border-black/[0.06] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-all hover:border-black/10">
              {/* Theme Preview */}
              <div className="h-32 bg-gradient-to-b from-white to-gray-50 p-6 border-b border-black/[0.06]">
                <div className="flex items-center gap-4">
                  {/* Color swatches */}
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded" style={{ backgroundColor: blueTheme.colors.primary }} />
                    <div className="w-8 h-8 rounded" style={{ backgroundColor: blueTheme.colors.secondary }} />
                    <div className="w-8 h-8 rounded" style={{ backgroundColor: blueTheme.colors.accent }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: blueTheme.colors.primary }}>
                      {blueTheme.name}
                    </h3>
                    <p className="text-sm" style={{ color: blueTheme.colors.text.light }}>
                      Profesjonalny i elegancki
                    </p>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-4">
                <Link
                  href="/editor"
                  onClick={handleUseTheme}
                  className="block w-full text-center rounded-lg px-4 py-2.5 font-semibold text-white transition-all active:scale-[0.99]"
                  style={{ backgroundColor: blueTheme.colors.primary }}
                >
                  Użyj tego motywu
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
