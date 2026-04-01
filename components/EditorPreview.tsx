"use client";

import { useState } from "react";
import { CVData } from "./Editor";
import DeleteButton from "./DeleteButton";
import ConfirmDialog from "./ConfirmDialog";

interface EditorPreviewProps {
  cvData: CVData;
  setCvData: (data: CVData) => void;
}

type DeleteAction = {
  type: "experience" | "education" | "skill" | "language" | "interest";
  index: number;
  name: string;
} | null;

export default function EditorPreview({ cvData, setCvData }: EditorPreviewProps) {
  const [deleteAction, setDeleteAction] = useState<DeleteAction>(null);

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
  return (
    <>
    <div className="flex w-[60%] shrink-0 items-start justify-center bg-black/[0.02] p-10 overflow-auto">
    {/* A4 page preview */ }
    < div className = "w-[595px] min-h-[842px] rounded-lg bg-white shadow-[0_4px_24px_rgba(0,0,0,0.12)] p-12" >
      {/* Name / header area */ }
      < div className = "flex items-start justify-between border-b border-black/[0.06] pb-6 mb-6" >
        <div className="flex-1">
          <h2 className="text-2xl font-bold tracking-tight text-black/85" >
            { cvData.personal.name || "Imię Nazwisko" }
          </h2>
          < p className = "mt-1 text-sm text-black/40" >
            { cvData.personal.position || "Stanowisko" } · { cvData.personal.email || "email@example.com" } · { cvData.personal.phone || "+48 000 000 000" }
            { cvData.personal.address && " · " + cvData.personal.address }
          </p>
        </div>
        {cvData.photo && (
          <div className="ml-6 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cvData.photo}
              alt={cvData.personal.name || "Zdjęcie profilowe"}
              className="w-24 h-24 rounded-lg object-cover border border-black/[0.06]"
            />
          </div>
        )}
      </div>

  {/* Summary */ }
  {
    cvData.summary && (
      <section className="mb-6" >
        <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-2" >
          O mnie
            </h3>
            < p className = "text-sm text-black/70 leading-relaxed" >
              { cvData.summary }
              </p>
              </section>
        )
  }

  {/* Experience */ }
  {
    cvData.experience.length > 0 && (
      <section className="mb-6" >
        <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-3" >
          Doświadczenie
          </h3>
    {
      cvData.experience.map((exp, i) => (
        <div
                key= { i }
                className = "group relative mb-4 rounded-xl border border-black/[0.06] p-4 hover:border-black/[0.12] transition-colors"
        >
        <DeleteButton
          onClick={() => setDeleteAction({ type: "experience", index: i, name: exp.position })}
        />
        <div className="flex items-center justify-between mb-2" >
      <h4 className="text-sm font-semibold text-black/85" > { exp.position } </h4>
      < span className = "text-xs text-black/40" >
      { exp.dateFrom } { exp.dateTo && `- ${exp.dateTo}` }
      </span>
      </div>
      < p className = "text-xs font-medium text-black/50 mb-2" > { exp.company } </p>
                {
          exp.description && (
            <p className="text-xs text-black/60 leading-relaxed">
              { exp.description }
              </p>
                )
    }
    </div>
            ))
  }
  </section>
        )
}

{/* Education */ }
{
  cvData.education.length > 0 && (
    <section className="mb-6" >
      <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-3" >
        Edukacja
        </h3>
  {
    cvData.education.map((edu, i) => (
      <div key= { i } className = "group relative rounded-xl border border-black/[0.06] p-4 mb-3 last:mb-0 hover:border-black/[0.12] transition-colors" >
      <DeleteButton
        onClick={() => setDeleteAction({ type: "education", index: i, name: edu.degree })}
      />
      <div className="flex items-center justify-between mb-2" >
    <h4 className="text-sm font-semibold text-black/85" > { edu.degree } </h4>
    < span className = "text-xs text-black/40" >
    { edu.dateFrom } { edu.dateTo && `- ${edu.dateTo}` }
    </span>
    </div>
    < p className = "text-xs font-medium text-black/50" > { edu.school } </p>
                { edu.level && <p className="text-xs text-black/40 mt-1"> { edu.level } </p> }
      </div>
    ))
  }
  </section>
        )
}

{/* Skills */ }
{
  cvData.skills.length > 0 && (
    <section className="mb-6" >
      <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-3" >
        Umiejętności
        </h3>
        < div className = "space-y-2" >
        {
          cvData.skills.map((skill, i) => (
            <div key= { i } className = "group relative flex items-center justify-between rounded-lg border border-black/[0.06] px-3 py-2 hover:border-black/[0.12] transition-colors" >
            <DeleteButton
              onClick={() => setDeleteAction({ type: "skill", index: i, name: skill.name })}
              size="sm"
            />
            <span className="text-sm font-medium text-black/85" > { skill.name } </span>
          < span className = "text-xs text-black/40" > { skill.level } </span>
          </div>
          ))
        }
          </div>
          </section>
        )
}

{/* Languages */ }
{
  cvData.languages.length > 0 && (
    <section className="mb-6" >
      <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-3" >
        Języki
        </h3>
        < div className = "space-y-2" >
        {
          cvData.languages.map((lang, i) => (
            <div key= { i } className = "group relative flex items-center justify-between rounded-lg border border-black/[0.06] px-3 py-2 hover:border-black/[0.12] transition-colors" >
            <DeleteButton
              onClick={() => setDeleteAction({ type: "language", index: i, name: lang.name })}
              size="sm"
            />
            <span className="text-sm font-medium text-black/85" > { lang.name } </span>
          < span className = "text-xs text-black/40" > { lang.level } </span>
          </div>
          ))
        }
          </div>
          </section>
        )
}

{/* Interests */ }
{
  cvData.interests.length > 0 && (
    <section>
    <h3 className="text-xs font-semibold uppercase tracking-wider text-black/40 mb-3" >
      Zainteresowania
      </h3>
      < div className = "flex flex-wrap gap-2" >
      {
        cvData.interests.map((interest, i) => (
          <span
                  key= { i }
                  className = "group relative inline-block rounded-full border border-black/[0.06] bg-black/[0.02] px-4 py-1.5 pr-8 text-xs font-medium text-black/70 hover:border-black/[0.12] transition-colors"
          >
          { interest }
          <DeleteButton
            onClick={() => setDeleteAction({ type: "interest", index: i, name: interest })}
            size="sm"
            variant="pill"
          />
          </span>
        ))
      }
        </div>
        </section>
        )
}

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
