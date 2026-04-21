"use client";

import { useState, forwardRef } from "react";
import { CVData } from "./Editor";
import DeleteButton from "./DeleteButton";
import ConfirmDialog from "./ConfirmDialog";
import { useTheme } from "@/contexts/ThemeContext";

interface EditorPreviewProps {
  cvData: CVData;
  setCvData: (data: CVData) => void;
}

type DeleteAction = {
  type: "experience" | "education" | "skill" | "language" | "interest";
  index: number;
  name: string;
} | null;

const EditorPreviewContent = forwardRef<HTMLDivElement, EditorPreviewProps>(
  ({ cvData, setCvData }, ref) => {
    const [deleteAction, setDeleteAction] = useState<DeleteAction>(null);
    const { theme } = useTheme();

  const handleDelete = () => {
    if (!deleteAction) return;

    switch (deleteAction.type) {
      case "experience":
        setCvData({
          ...cvData,
          experience: cvData.experience.filter((_, i) => i !== deleteAction.index),
        });
        break;
      case "education":
        setCvData({
          ...cvData,
          education: cvData.education.filter((_, i) => i !== deleteAction.index),
        });
        break;
      case "skill":
        setCvData({
          ...cvData,
          skills: cvData.skills.filter((_, i) => i !== deleteAction.index),
        });
        break;
      case "language":
        setCvData({
          ...cvData,
          languages: cvData.languages.filter((_, i) => i !== deleteAction.index),
        });
        break;
      case "interest":
        setCvData({
          ...cvData,
          interests: cvData.interests.filter((_, i) => i !== deleteAction.index),
        });
        break;
    }

    setDeleteAction(null);
  };

  const linkedinUrl = cvData.personal.linkedin
    ? cvData.personal.linkedin.startsWith("http://") || cvData.personal.linkedin.startsWith("https://")
      ? cvData.personal.linkedin
      : `https://${cvData.personal.linkedin}`
    : "";
  return (
    <>
    <div className="flex w-[60%] shrink-2 items-start justify-center bg-black/[0.02] p-10 overflow-auto">
    {/* A4 page preview */ }
    < div ref={ref} className = "w-[595px] min-h-[842px] rounded-lg bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)] p-8" >
      {/* Header with name and summary */}
      <div className="mb-4 flex items-start justify-between gap-4">
        {/* Left: Name and Position */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold" style={{ color: theme.colors.primary }}>
            {cvData.personal.name || "Imię Nazwisko"}
          </h1>
          {cvData.personal.position && (
            <p className="text-sm font-medium mt-1" style={{ color: theme.colors.text.secondary }}>
              {cvData.personal.position}
            </p>
          )}
        </div>
        {/* Right: Summary */}
        {cvData.summary && (
          <div className="flex-1">
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
              O mnie
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: theme.colors.text.secondary, textAlign: 'justify' }}>
              {cvData.summary}
            </p>
          </div>
        )}
      </div>

      {/* Two-column layout with content */}
      <div className="flex gap-6">
        {/* LEFT COLUMN (1/3 width) - sticky at top */}
        <div className="w-1/3 space-y-4 self-start">
          {/* Photo */}
          {cvData.photo && (
            <div className="mb-3">
              <img
                src={cvData.photo}
                alt={cvData.personal.name || "Zdjęcie profilowe"}
                className="w-full rounded-lg object-cover border" 
                style={{ borderColor: theme.colors.border }}
              />
            </div>
          )}

          {/* Contact Section */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
              Kontakt
            </h3>
            <div className="space-y-1 text-xs" style={{ color: theme.colors.text.secondary }}>
              {cvData.personal.email && <p>{cvData.personal.email}</p>}
              {cvData.personal.phone && <p>{cvData.personal.phone}</p>}
              {cvData.personal.address && <p>{cvData.personal.address}</p>}
              {cvData.personal.linkedin && (
                <p>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    style={{ color: theme.colors.accent }}
                  >
                    LinkedIn
                  </a>
                </p>
              )}
            </div>
          </section>

          {/* Languages */}
          {cvData.languages.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
                Języki
              </h3>
              <div className="space-y-2">
                {cvData.languages.map((lang, i) => (
                  <div key={i} className="group relative flex items-center justify-between text-xs gap-2">
                    <DeleteButton
                      onClick={() => setDeleteAction({ type: "language", index: i, name: lang.name })}
                      size="sm"
                    />
                    <span style={{ color: theme.colors.text.primary }} className="flex-1">{lang.name}</span>
                    <span style={{ color: theme.colors.text.light }} className="shrink-0">{lang.level}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Interests */}
          {cvData.interests.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
                Zainteresowania
              </h3>
              <div className="flex flex-wrap gap-1">
                {cvData.interests.map((interest, i) => {
                  const bgColor = theme.colors.accent + '20';
                  return (
                    <span
                      key={i}
                      className="group relative inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{ borderColor: theme.colors.accent, backgroundColor: bgColor, color: theme.colors.primary }}
                    >
                      {interest}
                      <DeleteButton
                        onClick={() => setDeleteAction({ type: "interest", index: i, name: interest })}
                        size="sm"
                        variant="pill"
                      />
                    </span>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN (2/3 width) */}
        <div className="flex-1 space-y-4">
          {/* Experience */}
          {cvData.experience.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
                Doświadczenie
              </h3>
              <div className="space-y-2">
                {cvData.experience.map((exp, i) => (
                  <div key={i} className="group relative rounded border p-2 text-xs" style={{ borderColor: theme.colors.border }}>
                    <DeleteButton
                      onClick={() => setDeleteAction({ type: "experience", index: i, name: exp.position })}
                    />
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold" style={{ color: theme.colors.primary }}>
                          {exp.position}
                        </h4>
                        <p className="font-medium" style={{ color: theme.colors.text.secondary }}>
                          {exp.company}
                        </p>
                      </div>
                      <span style={{ color: theme.colors.text.light }}>
                        {exp.dateFrom} {exp.dateTo && `- ${exp.dateTo}`}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="mt-1 leading-relaxed" style={{ color: theme.colors.text.secondary }}>
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {cvData.education.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
                Edukacja
              </h3>
              <div className="space-y-2">
                {cvData.education.map((edu, i) => (
                  <div key={i} className="group relative rounded border p-2 text-xs" style={{ borderColor: theme.colors.border }}>
                    <DeleteButton
                      onClick={() => setDeleteAction({ type: "education", index: i, name: edu.degree })}
                    />
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold" style={{ color: theme.colors.primary }}>
                          {edu.degree}
                        </h4>
                        <p className="font-medium" style={{ color: theme.colors.text.secondary }}>
                          {edu.school}
                        </p>
                      </div>
                      <span style={{ color: theme.colors.text.light }}>
                        {edu.dateFrom} {edu.dateTo && `- ${edu.dateTo}`}
                      </span>
                    </div>
                    {edu.level && (
                      <p className="mt-1" style={{ color: theme.colors.text.light }}>
                        {edu.level}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {cvData.skills.length > 0 && (
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: theme.colors.secondary }}>
                Umiejętności
              </h3>
              <div className="flex flex-wrap gap-1">
                {cvData.skills.map((skill, i) => (
                  <div key={i} className="group relative flex items-center gap-1 rounded border px-2 py-1 text-xs" style={{ borderColor: theme.colors.border }}>
                    <DeleteButton
                      onClick={() => setDeleteAction({ type: "skill", index: i, name: skill.name })}
                      size="sm"
                    />
                    <span style={{ color: theme.colors.text.primary }}>{skill.name}</span>
                    <span style={{ color: theme.colors.text.light }}>({skill.level})</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mt-6 text-[9px] leading-relaxed text-center" style={{ color: theme.colors.text.light }}>
        Wyrażam zgodę na przetwarzanie moich danych osobowych w celu prowadzenia rekrutacji.
      </p>
    </div>
      </div>

      <ConfirmDialog
        isOpen={deleteAction !== null}
        title="Potwierdzenie usunięcia"
        message={`Czy na pewno chcesz usunąć "${deleteAction?.name}"? Tej operacji nie można cofnąć.`}
        confirmText="Usuń"
        cancelText="Anuluj"
        onConfirm={handleDelete}
        onCancel={() => setDeleteAction(null)}
      />
    </>
  );
  }
);

EditorPreviewContent.displayName = 'EditorPreview';

export default EditorPreviewContent;
