"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitStudentEnquiry } from "@/lib/api";
import { trackTutorFormStep, trackTutorLeadSubmitted } from "@/lib/analytics";
import { LOCALITY_OPTIONS } from "@/components/inquiry/modal/formSchema";
import { SearchableLocalitySelect } from "@/components/ui/SearchableLocalitySelect";

const OTHER_LOCALITY = "Patna (Other Locality)";

const CLASSES = [
  { value: "Nursery", emoji: "🐣" },
  { value: "LKG", emoji: "🐥" },
  { value: "UKG", emoji: "🦋" },
];

const SCHOOL_STAGES = [
  { value: "Abhi school shuru nahi kiya", emoji: "🏠" },
  { value: "Is saal school shuru karna hai", emoji: "🎒" },
  { value: "School jaata / jaati hai", emoji: "🏫" },
];

const TIMINGS = [
  { value: "Morning", emoji: "🌅" },
  { value: "Afternoon", emoji: "☀️" },
  { value: "Evening", emoji: "🌇" },
  { value: "Flexible", emoji: "🤝" },
];

const GENDERS = [
  { value: "female", label: "Beti", emoji: "👧" },
  { value: "male", label: "Beta", emoji: "👦" },
] as const;

const STEPS = ["Class", "School", "Samay", "Area", "Bachcha", "Sampark"];

const inputClass =
  "w-full h-12 rounded-xl border-2 border-[#F1E3CC] bg-white px-4 text-base text-[#101D36] focus:border-[#FF6B6B] focus:outline-none";

function Tile({
  selected,
  onClick,
  emoji,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  emoji: string;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-4 p-3 text-center transition-transform hover:scale-105 ${
        selected ? "border-[#FF6B6B] bg-[#FFE9E9]" : "border-transparent bg-[#FFF9F0]"
      }`}
    >
      <span className="text-4xl" aria-hidden="true">{emoji}</span>
      <span className="text-sm font-bold text-[#101D36]">{label}</span>
    </button>
  );
}

const EMPTY = {
  studentClass: "",
  school: "",
  timing: "",
  locality: "",
  customLocality: "",
  gender: "" as "male" | "female" | "",
  childName: "",
  parentName: "",
  phone: "",
  agreed: false,
};

interface KidsEnquiryFormProps {
  initialClass?: string;
  initialLocality?: string;
  /** Set when an academic form hands over after its own class step: this form then starts at "School". */
  onBackToClass?: (studentClass: string) => void;
  onClose?: () => void;
}

function getInitialData(initialClass: string, initialLocality: string): typeof EMPTY {
  const listed = !initialLocality || LOCALITY_OPTIONS.includes(initialLocality);
  return {
    ...EMPTY,
    studentClass: initialClass,
    locality: listed ? initialLocality : OTHER_LOCALITY,
    customLocality: listed ? "" : initialLocality,
  };
}

export function KidsEnquiryForm({
  initialClass = "",
  initialLocality = "",
  onBackToClass,
  onClose,
}: KidsEnquiryFormProps = {}) {
  const [data, setData] = useState(() => getInitialData(initialClass, initialLocality));
  const firstStep = onBackToClass ? 1 : 0;
  const [step, setStep] = useState(firstStep);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const update = (patch: Partial<typeof EMPTY>) => {
    setData((prev) => ({ ...prev, ...patch }));
    setError("");
  };

  const locality =
    data.locality === OTHER_LOCALITY ? data.customLocality.trim() : data.locality;

  const stepError = (): string => {
    if (step === 0 && !data.studentClass) return "Bachche ki class chuniye.";
    if (step === 1 && !data.school) return "School ke baare mein ek option chuniye.";
    if (step === 2 && !data.timing) return "Samay chuniye.";
    if (step === 3 && !locality) return "Apna area batayein.";
    if (step === 4 && !data.gender) return "Beti ya beta chuniye.";
    if (step === 4 && !data.childName.trim()) return "Bachche ka naam likhiye.";
    if (step === 5 && !data.parentName.trim()) return "Apna naam likhiye.";
    if (step === 5 && !/^[6-9]\d{9}$/.test(data.phone)) return "Sahi 10 digit mobile number likhiye.";
    if (step === 5 && !data.agreed) return "Terms aur Privacy Policy accept kijiye.";
    return "";
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const problem = stepError();
    if (problem) {
      setError(problem);
      return;
    }
    trackTutorFormStep({
      stepNumber: step + 1,
      selectedClass: data.studentClass,
      selectedLocality: locality,
    });
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }

    setSending(true);
    // Nursery / LKG / UKG is what marks this as a Wellfind Kids lead in the CRM.
    const result = await submitStudentEnquiry({
      name: data.childName.trim(),
      phoneNumber: data.phone,
      studentClass: data.studentClass,
      studentGender: data.gender || undefined,
      preferredTeacherGender: "female",
      locality,
      subjects: ["All-round learning (Wellfind Kids)"],
      preferredTiming: data.timing,
      budgetRange: "To be discussed",
      additionalNotes: `Wellfind Kids | Parent: ${data.parentName.trim()} | School: ${data.school}`,
      agreedToPolicy: true,
    });
    setSending(false);

    if (!result.success) {
      setError("Form submit nahi ho paaya. Dobara try karein ya WhatsApp karein.");
      return;
    }
    trackTutorLeadSubmitted({
      formType: "parent_enquiry",
      selectedClass: data.studentClass,
      selectedLocality: locality,
    });
    setDone(true);
  };

  if (done) {
    return (
      <div role="status" className="rounded-[2rem] bg-white p-8 text-center shadow-xl">
        <CheckCircle2 className="mx-auto h-16 w-16 text-[#0F6F63]" aria-hidden="true" />
        <p className="mt-4 text-2xl font-extrabold text-[#101D36]">Dhanyavaad!</p>
        <p className="mt-2 text-[#344054]">
          {data.childName.trim()} ke liye aapki enquiry mil gayi hai. Hum aapse sampark karenge.
        </p>
        {onClose && (
          <button type="button" onClick={onClose} className="mt-6 inline-flex min-h-12 cursor-pointer items-center rounded-full bg-[#FF6B6B] px-6 font-extrabold text-[#101D36]">
            Band karein
          </button>
        )}
      </div>
    );
  }

  return (
    <form
      data-inquiry-form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[2rem] bg-white p-5 shadow-xl sm:p-8"
    >
      <ol className="mb-6 flex gap-1.5" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
        {STEPS.map((label, i) => (
          <li key={label} className="flex-1 text-center">
            <span className={`block h-2 rounded-full ${i <= step ? "bg-[#FF6B6B]" : "bg-[#F1E3CC]"}`} />
            <span className="mt-1 hidden text-xs font-semibold text-[#53647D] sm:block">{label}</span>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset>
          <legend className="mb-4 w-full text-center text-xl font-extrabold text-[#101D36]">Bachche ki class?</legend>
          <div className="grid grid-cols-3 gap-3">
            {CLASSES.map((item) => (
              <Tile key={item.value} emoji={item.emoji} label={item.value} selected={data.studentClass === item.value} onClick={() => update({ studentClass: item.value })} />
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <div>
          <fieldset>
            <legend className="mb-4 w-full text-center text-xl font-extrabold text-[#101D36]">Bachcha abhi school jaata hai?</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {SCHOOL_STAGES.map((item) => (
                <Tile key={item.value} emoji={item.emoji} label={item.value} selected={data.school === item.value} onClick={() => update({ school: item.value })} />
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {step === 2 && (
        <fieldset>
          <legend className="mb-4 w-full text-center text-xl font-extrabold text-[#101D36]">Kis samay?</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TIMINGS.map((item) => (
              <Tile key={item.value} emoji={item.emoji} label={item.value} selected={data.timing === item.value} onClick={() => update({ timing: item.value })} />
            ))}
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <label htmlFor="kids-locality" className="block text-center text-xl font-extrabold text-[#101D36]">📍 Aapka area?</label>
          <SearchableLocalitySelect
            id="kids-locality"
            value={data.locality}
            onChange={(val) => update({ locality: val })}
            options={LOCALITY_OPTIONS.filter((item) => item !== OTHER_LOCALITY)}
            otherOptionLabel={OTHER_LOCALITY}
            placeholder="Area chuniye"
            ariaLabel="Patna area"
          />
          {data.locality === OTHER_LOCALITY && (
            <input aria-label="Area ka naam" placeholder="Area ka naam" maxLength={200} value={data.customLocality} onChange={(e) => update({ customLocality: e.target.value })} className={inputClass} />
          )}
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <fieldset>
            <legend className="mb-4 w-full text-center text-xl font-extrabold text-[#101D36]">Aapka nanha sitara</legend>
            <div className="grid grid-cols-2 gap-3">
              {GENDERS.map((item) => (
                <Tile key={item.value} emoji={item.emoji} label={item.label} selected={data.gender === item.value} onClick={() => update({ gender: item.value })} />
              ))}
            </div>
          </fieldset>
          <input aria-label="Bachche ka naam" placeholder="Bachche ka naam" maxLength={100} value={data.childName} onChange={(e) => update({ childName: e.target.value })} className={inputClass} />
        </div>
      )}

      {step === 5 && (
        <div className="space-y-3">
          <p className="text-center text-xl font-extrabold text-[#101D36]">📞 Aapse kaise baat karein?</p>
          <input aria-label="Aapka naam" placeholder="Aapka naam (Mummy / Papa)" autoComplete="name" maxLength={100} value={data.parentName} onChange={(e) => update({ parentName: e.target.value })} className={inputClass} />
          <input aria-label="Mobile number" placeholder="10 digit mobile number" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={data.phone} onChange={(e) => update({ phone: e.target.value.replace(/\D/g, "") })} className={inputClass} />
          <label className="flex items-start gap-2 text-sm text-[#344054]">
            <input type="checkbox" checked={data.agreed} onChange={(e) => update({ agreed: e.target.checked })} className="mt-1 h-4 w-4 accent-[#FF6B6B]" />
            <span>
              Main <Link href="/terms-and-conditions" target="_blank" className="underline">Terms</Link> aur{" "}
              <Link href="/privacy-policy" target="_blank" className="underline">Privacy Policy</Link> se sahmat hoon.
            </span>
          </label>
        </div>
      )}

      <p role="alert" className="mt-4 min-h-5 text-center text-sm font-semibold text-red-600">{error}</p>

      <div className="mt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            setError("");
            if (step === firstStep) onBackToClass?.(data.studentClass);
            else setStep(step - 1);
          }}
          disabled={step === 0 || sending}
          className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full px-4 font-bold text-[#101D36] disabled:invisible"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Peeche
        </button>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-[#FF6B6B] px-6 font-extrabold text-[#101D36] shadow-lg disabled:opacity-60"
        >
          {step === STEPS.length - 1 ? "Enquiry bhejein" : "Aage"}
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : step === STEPS.length - 1 ? (
            <Send className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
