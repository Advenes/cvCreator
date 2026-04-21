"use client";

import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Languages,
  Heart,
  FileText,
  Image,
  Palette,
} from "lucide-react";

const sections = [
  { id: "personal", label: "Dane osobowe", icon: User },
  { id: "photo", label: "Zdjęcie", icon: Image },
  { id: "summary", label: "O mnie", icon: FileText },
  { id: "experience", label: "Doświadczenie", icon: Briefcase },
  { id: "education", label: "Edukacja", icon: GraduationCap },
  { id: "skills", label: "Umiejętności", icon: Wrench },
  { id: "languages", label: "Języki", icon: Languages },
  { id: "interests", label: "Zainteresowania", icon: Heart },
  { id: "theme", label:"Motyw", icon: Palette}
];

interface EditorSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function EditorSidebar({ activeSection, setActiveSection }: EditorSidebarProps) {

  return (
    <aside className="flex h-full w-[20%] shrink-0 flex-col border-r border-black/[0.06] bg-white">
      {/* Sidebar header */}
      <div className="px-6 pt-6 pb-4">
        <p className="text-xs font-medium uppercase tracking-wider text-black/40">
          Sekcje
        </p>
      </div>

      {/* Menu items */}
      <nav className="flex flex-1 flex-col gap-1 px-3 overflow-y-auto">
        {sections.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                isActive
                  ? "bg-black/[0.04] shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
                  : "hover:bg-black/[0.02]"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  isActive ? "bg-black/[0.06]" : "bg-black/[0.03]"
                }`}
              >
                <Icon
                  size={16}
                  className={isActive ? "text-black/70" : "text-black/40"}
                />
              </span>
              <span
                className={`text-sm font-medium ${
                  isActive ? "text-black/85" : "text-black/50"
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-black/[0.06] px-6 py-4">
        <p className="text-xs text-black/30 text-center">
          Kreator CV v1.0
        </p>
      </div>
    </aside>
  );
}
