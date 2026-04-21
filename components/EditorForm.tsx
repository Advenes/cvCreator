"use client";

import { useState } from "react";
import { User, Briefcase, GraduationCap, Wrench, Languages, Heart, FileText, Image, X, Palette } from "lucide-react";
import { CVData } from "./Editor";
import ImageCropper from "./ImageCropper";

interface EditorFormProps {
  activeSection: string;
  cvData: CVData;
  setCvData: (data: CVData) => void;
}

export default function EditorForm({ activeSection, cvData, setCvData }: EditorFormProps) {
  // Temporary state for experience form
  const [tempExperience, setTempExperience] = useState({
    position: "",
    company: "",
    dateFrom: "",
    dateTo: "",
    description: "",
  });

  // Temporary state for education form
  const [tempEducation, setTempEducation] = useState({
    degree: "",
    school: "",
    dateFrom: "",
    dateTo: "",
    level: "",
  });

  // Temporary state for skills form
  const [tempSkill, setTempSkill] = useState({
    name: "",
    level: "Początkujący",
  });

  // Temporary state for languages form
  const [tempLanguage, setTempLanguage] = useState({
    name: "",
    level: "A1",
  });

  // Temporary state for interests form
  const [tempInterest, setTempInterest] = useState("");
  
  // Temporary state for theme form
  const [tempTheme, setTempTheme] = useState("");

  // Temporary state for photo cropping
  const [tempPhoto, setTempPhoto] = useState("");
  const [showCropper, setShowCropper] = useState(false);
  const renderFormContent = () => {
    switch (activeSection) {
      case "photo":
        return (
          <>
            <div className="space-y-4">
              <h2 className="flex items-center gap-2 text-base font-semibold text-black/85">
                {/* eslint-disable-next-line jsx-a11y/alt-text */}
                <Image size={18} className="text-black/60" />
                Zdjęcie
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-black/60 mb-1.5">
                    Prześlij zdjęcie
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setTempPhoto(reader.result as string);
                          setShowCropper(true);
                        };
                        reader.readAsDataURL(file);
                      }
                      // Reset input to allow re-selecting the same file
                      e.target.value = "";
                    }}
                    className="w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 file:mr-4 file:rounded-md file:border-0 file:bg-black/[0.04] file:px-4 file:py-1.5 file:text-xs file:font-medium file:text-black/70 hover:file:bg-black/[0.06] focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
                  />
                </div>
                {cvData.photo && (
                  <div className="relative">
                    <div className="rounded-lg border border-black/[0.06] p-4 bg-black/[0.02]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cvData.photo}
                        alt="Podgląd zdjęcia"
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                    <button
                      onClick={() => setCvData({ ...cvData, photo: "" })}
                      className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/80 text-white hover:bg-black transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
            {showCropper && tempPhoto && (
              <ImageCropper
                image={tempPhoto}
                onCropComplete={(croppedImage) => {
                  setCvData({ ...cvData, photo: croppedImage });
                  setShowCropper(false);
                  setTempPhoto("");
                }}
                onCancel={() => {
                  setShowCropper(false);
                  setTempPhoto("");
                }}
              />
            )}
          </>
        );

      case "personal":
        return (
          <div className= "space-y-4" >
          <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
            <User size={ 18 } className = "text-black/60" />
              Dane osobowe
                </h2>
                < div className = "space-y-3" >
                  <div>
                  <label className="block text-xs font-medium text-black/60 mb-1.5" >
                    Imię i nazwisko
                      </label>
                      < input
        type = "text"
        className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
        placeholder = "Jan Kowalski"
        value = { cvData.personal.name }
        onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, name: e.target.value  ?? ""} })
}
                />
  </div>
  <div>
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Stanowisko
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Frontend Developer"
value = { cvData.personal.position || "" }
onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, position: e.target.value } })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Email
    </label>
    < input
type = "email"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "jan.kowalski@example.com"
value = { cvData.personal.email || "" }
onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, email: e.target.value } })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Telefon
    </label>
    < input
type = "tel"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "+48 123 456 789"
value = { cvData.personal.phone || "" }
onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, phone: e.target.value } })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Adres
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Warszawa, Polska"
value = { cvData.personal.address || "" }
onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, address: e.target.value } })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    LinkedIn
    </label>
    < input
type = "url"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Dodaj link do profilu LinkedIn"
value = { cvData.personal.linkedin || "" }
onChange = {(e) => setCvData({ ...cvData, personal: { ...cvData.personal, linkedin: e.target.value } })}
                />
  </div>
  </div>
  </div>
        );

      case "experience":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <Briefcase size={ 18 } className = "text-black/60" />
      Doświadczenie zawodowe
        </h2>
        < div className = "space-y-3" >
          <div>
          <label className="block text-xs font-medium text-black/60 mb-1.5" >
            Stanowisko
            </label>
            < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Senior Developer"
value = { tempExperience.position || ""}
onChange = {(e) => setTempExperience({ ...tempExperience, position: e.target.value })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Firma
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Tech Company"
value = { tempExperience.company }
onChange = {(e) => setTempExperience({ ...tempExperience, company: e.target.value })}
                />
  </div>
  < div className = "grid grid-cols-2 gap-3" >
    <div>
    <label className="block text-xs font-medium text-black/60 mb-1.5" >
      Od
      </label>
      < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "01/2020"
value = { tempExperience.dateFrom || ""}
onChange = {(e) => setTempExperience({ ...tempExperience, dateFrom: e.target.value })}
                  />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Do
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Obecnie"
value = { tempExperience.dateTo || ""}
onChange = {(e) => setTempExperience({ ...tempExperience, dateTo: e.target.value })}
                  />
  </div>
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Opis
    </label>
    < textarea
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04] min-h-[100px] resize-none"
placeholder = "Opisz swoje obowiązki i osiągnięcia..."
value = { tempExperience.description ||""}
onChange = {(e) => setTempExperience({ ...tempExperience, description: e.target.value })}
                />
  </div>
  < button
onClick = {() => {
  const newExperience = {
    position: tempExperience.position || "Senior Developer",
    company: tempExperience.company || "Tech Company",
    dateFrom: tempExperience.dateFrom || "01/2020",
    dateTo: tempExperience.dateTo || "Obecnie",
    description: tempExperience.description || "Opisz swoje obowiązki i osiągnięcia...",
  };
  setCvData({
    ...cvData,
    experience: [...cvData.experience, newExperience],
  });
  setTempExperience({
    position: "",
    company: "",
    dateFrom: "",
    dateTo: "",
    description: "",
  });
}}
className = "w-full rounded-lg bg-black/90 px-3 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors"
  >
  Dodaj
  </button>
  </div>
  </div>
        );

      case "education":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <GraduationCap size={ 18 } className = "text-black/60" />
      Edukacja
      </h2>
      < div className = "space-y-3" >
        <div>
        <label className="block text-xs font-medium text-black/60 mb-1.5" >
          Kierunek
          </label>
          < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Informatyka"
value = { tempEducation.degree ||""}
onChange = {(e) => setTempEducation({ ...tempEducation, degree: e.target.value })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Uczelnia
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Uniwersytet Warszawski"
value = { tempEducation.school ||""}
onChange = {(e) => setTempEducation({ ...tempEducation, school: e.target.value })}
                />
  </div>
  < div className = "grid grid-cols-2 gap-3" >
    <div>
    <label className="block text-xs font-medium text-black/60 mb-1.5" >
      Od
      </label>
      < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "2016"
value = { tempEducation.dateFrom }
onChange = {(e) => setTempEducation({ ...tempEducation, dateFrom: e.target.value })}
                  />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Do
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "2020"
value = { tempEducation.dateTo }
onChange = {(e) => setTempEducation({ ...tempEducation, dateTo: e.target.value })}
                  />
  </div>
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Stopień
    </label>
    < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Inżynier"
value = { tempEducation.level }
onChange = {(e) => setTempEducation({ ...tempEducation, level: e.target.value })}
                />
  </div>
  < button
onClick = {() => {
  const newEducation = {
    degree: tempEducation.degree || "Informatyka",
    school: tempEducation.school || "Uniwersytet Warszawski",
    dateFrom: tempEducation.dateFrom || "2016",
    dateTo: tempEducation.dateTo || "2020",
    level: tempEducation.level || "Inżynier",
  };
  setCvData({
    ...cvData,
    education: [...cvData.education, newEducation],
  });
  setTempEducation({
    degree: "",
    school: "",
    dateFrom: "",
    dateTo: "",
    level: "",
  });
}}
className = "w-full rounded-lg bg-black/90 px-3 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors"
  >
  Dodaj
  </button>
  </div>
  </div>
        );

      case "skills":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <Wrench size={ 18 } className = "text-black/60" />
      Umiejętności
      </h2>
      < div className = "space-y-3" >
        <div>
        <label className="block text-xs font-medium text-black/60 mb-1.5" >
          Umiejętność
          </label>
          < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "JavaScript"
value = { tempSkill.name }
onChange = {(e) => setTempSkill({ ...tempSkill, name: e.target.value })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Poziom
    </label>
    < select
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
value = { tempSkill.level }
onChange = {(e) => setTempSkill({ ...tempSkill, level: e.target.value })}
                >
  <option>Początkujący </option>
  < option > Średnio zaawansowany </option>
    < option > Zaawansowany </option>
    < option > Ekspert </option>
    </select>
    </div>
    < button
onClick = {() => {
  const newSkill = {
    name: tempSkill.name || "JavaScript",
    level: tempSkill.level || "Początkujący",
  };
  setCvData({
    ...cvData,
    skills: [...cvData.skills, newSkill],
  });
  setTempSkill({
    name: "",
    level: "Początkujący",
  });
}}
className = "w-full rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.04] transition-colors"
  >
  + Dodaj umiejętność
    </button>
    </div>
    </div>
        );

      case "languages":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <Languages size={ 18 } className = "text-black/60" />
      Języki
      </h2>
      < div className = "space-y-3" >
        <div>
        <label className="block text-xs font-medium text-black/60 mb-1.5" >
          Język
          </label>
          < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Angielski"
value = { tempLanguage.name }
onChange = {(e) => setTempLanguage({ ...tempLanguage, name: e.target.value })}
                />
  </div>
  < div >
  <label className="block text-xs font-medium text-black/60 mb-1.5" >
    Poziom
    </label>
    < select
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
value = { tempLanguage.level }
onChange = {(e) => setTempLanguage({ ...tempLanguage, level: e.target.value })}
                >
  <option>A1</option>
  < option >A2</option>
  < option >B1 </option>
    < option >B2</option>
      < option >C1</option>
      < option >C2</option>
      </select>
      </div>
      < button
onClick = {() => {
  const newLanguage = {
    name: tempLanguage.name || "Angielski",
    level: tempLanguage.level || "A1",
  };
  setCvData({
    ...cvData,
    languages: [...cvData.languages, newLanguage],
  });
  setTempLanguage({
    name: "",
    level: "A1",
  });
}}
className = "w-full rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.04] transition-colors"
  >
  + Dodaj język
    </button>
    </div>
    </div>
        );

      case "interests":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <Heart size={ 18 } className = "text-black/60" />
      Zainteresowania
      </h2>
      < div className = "space-y-3" >
        <div>
        <label className="block text-xs font-medium text-black/60 mb-1.5" >
          Zainteresowanie
          </label>
          < input
type = "text"
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04]"
placeholder = "Programowanie"
value = { tempInterest }
onChange = {(e) => setTempInterest(e.target.value)}
                />
  </div>
  < button
onClick = {() => {
  if (tempInterest.trim()) {
    setCvData({
      ...cvData,
      interests: [...cvData.interests, tempInterest],
    });
    setTempInterest("");
  }
}}
className = "w-full rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.04] transition-colors"
  >
  + Dodaj zainteresowanie
    </button>
    </div>
    </div>
        );

      case "summary":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <FileText size={ 18 } className = "text-black/60" />
      O mnie
        </h2>
        < div className = "space-y-3" >
          <div>
          <label className="block text-xs font-medium text-black/60 mb-1.5" >
            O sobie
              </label>
              < textarea
className = "w-full rounded-lg border border-black/[0.06] bg-white px-3 py-2 text-sm text-black/85 placeholder:text-black/30 focus:border-black/20 focus:outline-none focus:ring-2 focus:ring-black/[0.04] min-h-[100px] resize-vertical overflow-hidden"
placeholder = "Napisz krótko o sobie, swoich celach zawodowych i kluczowych osiągnięciach..."
value = { cvData.summary || "" }
onChange = {(e) => {
  setCvData({ ...cvData, summary: e.target.value });
  // Auto-expand textarea
  e.target.style.height = 'auto';
  e.target.style.height = Math.min(e.target.scrollHeight, 400) + 'px';
}}
onInput={(e) => {
  e.currentTarget.style.height = 'auto';
  e.currentTarget.style.height = Math.min(e.currentTarget.scrollHeight, 400) + 'px';
}}
                />
  </div>
  </div>
  </div>
        );
      case "theme":
return (
  <div className= "space-y-4" >
  <h2 className="flex items-center gap-2 text-base font-semibold text-black/85" >
    <Palette size={ 18 } className = "text-black/60" />
      Motyw
        </h2>
        < div className = "space-y-3" >
          <div>
          <label className="block text-xs font-medium text-black/60 mb-1.5" >
            Motyw
          </label>
          </div>
          <div className="space-y-3">
          < button
onClick = {() => {
  setCvData({
    ...cvData,
    theme: "klasyczny",
  });
  setTempTheme("klasyczny");
}}
className = "w-full rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.04] transition-colors"
  >
  Klasyczny
    </button>
</div>
    <div className="space-y-3">
    < button
          
            onClick = {() => {
              setCvData({
                ...cvData,
                theme: "nowoczesny",
              });
              setTempTheme("nowoczesny");
            }}
          className = "w-full rounded-lg border border-black/[0.06] bg-black/[0.02] px-3 py-2 text-sm font-medium text-black/70 hover:bg-black/[0.04] transition-colors"
  >
  Nowoczesny
    </button>
</div>
  </div>
  </div>
        );

      default:
return null;
    }
  };

return (
  <aside className= "flex h-full w-[20%] shrink-0 flex-col border-r border-black/[0.06] bg-white overflow-y-auto" >
  <div className="p-6" >
    { renderFormContent() }
    </div>
    </aside>
  );
}
