import { ShieldCheck } from "lucide-react";

const VERIFY_QR_PATH =
  "M0,0h1v1h-1zM1,0h1v1h-1zM2,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM5,0h1v1h-1zM6,0h1v1h-1zM8,0h1v1h-1zM9,0h1v1h-1zM10,0h1v1h-1zM12,0h1v1h-1zM14,0h1v1h-1zM17,0h1v1h-1zM18,0h1v1h-1zM22,0h1v1h-1zM23,0h1v1h-1zM24,0h1v1h-1zM25,0h1v1h-1zM26,0h1v1h-1zM27,0h1v1h-1zM28,0h1v1h-1zM0,1h1v1h-1zM6,1h1v1h-1zM8,1h1v1h-1zM9,1h1v1h-1zM11,1h1v1h-1zM13,1h1v1h-1zM14,1h1v1h-1zM18,1h1v1h-1zM19,1h1v1h-1zM22,1h1v1h-1zM28,1h1v1h-1zM0,2h1v1h-1zM2,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM6,2h1v1h-1zM8,2h1v1h-1zM9,2h1v1h-1zM11,2h1v1h-1zM12,2h1v1h-1zM13,2h1v1h-1zM14,2h1v1h-1zM16,2h1v1h-1zM22,2h1v1h-1zM24,2h1v1h-1zM25,2h1v1h-1zM26,2h1v1h-1zM28,2h1v1h-1zM0,3h1v1h-1zM2,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM6,3h1v1h-1zM10,3h1v1h-1zM12,3h1v1h-1zM13,3h1v1h-1zM17,3h1v1h-1zM20,3h1v1h-1zM22,3h1v1h-1zM24,3h1v1h-1zM25,3h1v1h-1zM26,3h1v1h-1zM28,3h1v1h-1zM0,4h1v1h-1zM2,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM6,4h1v1h-1zM8,4h1v1h-1zM10,4h1v1h-1zM11,4h1v1h-1zM14,4h1v1h-1zM16,4h1v1h-1zM17,4h1v1h-1zM18,4h1v1h-1zM19,4h1v1h-1zM22,4h1v1h-1zM24,4h1v1h-1zM25,4h1v1h-1zM26,4h1v1h-1zM28,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM9,5h1v1h-1zM13,5h1v1h-1zM14,5h1v1h-1zM17,5h1v1h-1zM20,5h1v1h-1zM22,5h1v1h-1zM28,5h1v1h-1zM0,6h1v1h-1zM1,6h1v1h-1zM2,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM5,6h1v1h-1zM6,6h1v1h-1zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h1v1h-1zM23,6h1v1h-1zM24,6h1v1h-1zM25,6h1v1h-1zM26,6h1v1h-1zM27,6h1v1h-1zM28,6h1v1h-1zM9,7h1v1h-1zM10,7h1v1h-1zM11,7h1v1h-1zM12,7h1v1h-1zM13,7h1v1h-1zM14,7h1v1h-1zM16,7h1v1h-1zM18,7h1v1h-1zM19,7h1v1h-1zM20,7h1v1h-1zM0,8h1v1h-1zM3,8h1v1h-1zM4,8h1v1h-1zM5,8h1v1h-1zM6,8h1v1h-1zM7,8h1v1h-1zM8,8h1v1h-1zM10,8h1v1h-1zM11,8h1v1h-1zM14,8h1v1h-1zM15,8h1v1h-1zM16,8h1v1h-1zM17,8h1v1h-1zM19,8h1v1h-1zM21,8h1v1h-1zM24,8h1v1h-1zM26,8h1v1h-1zM27,8h1v1h-1zM28,8h1v1h-1zM0,9h1v1h-1zM2,9h1v1h-1zM4,9h1v1h-1zM5,9h1v1h-1zM8,9h1v1h-1zM9,9h1v1h-1zM10,9h1v1h-1zM11,9h1v1h-1zM13,9h1v1h-1zM15,9h1v1h-1zM18,9h1v1h-1zM19,9h1v1h-1zM21,9h1v1h-1zM23,9h1v1h-1zM24,9h1v1h-1zM26,9h1v1h-1zM27,9h1v1h-1zM0,10h1v1h-1zM1,10h1v1h-1zM2,10h1v1h-1zM3,10h1v1h-1zM4,10h1v1h-1zM6,10h1v1h-1zM12,10h1v1h-1zM14,10h1v1h-1zM15,10h1v1h-1zM17,10h1v1h-1zM20,10h1v1h-1zM23,10h1v1h-1zM26,10h1v1h-1zM3,11h1v1h-1zM5,11h1v1h-1zM7,11h1v1h-1zM9,11h1v1h-1zM10,11h1v1h-1zM11,11h1v1h-1zM14,11h1v1h-1zM15,11h1v1h-1zM17,11h1v1h-1zM20,11h1v1h-1zM21,11h1v1h-1zM25,11h1v1h-1zM28,11h1v1h-1zM0,12h1v1h-1zM1,12h1v1h-1zM2,12h1v1h-1zM3,12h1v1h-1zM6,12h1v1h-1zM7,12h1v1h-1zM13,12h1v1h-1zM14,12h1v1h-1zM15,12h1v1h-1zM19,12h1v1h-1zM20,12h1v1h-1zM22,12h1v1h-1zM23,12h1v1h-1zM28,12h1v1h-1zM1,13h1v1h-1zM2,13h1v1h-1zM4,13h1v1h-1zM5,13h1v1h-1zM7,13h1v1h-1zM8,13h1v1h-1zM10,13h1v1h-1zM12,13h1v1h-1zM14,13h1v1h-1zM15,13h1v1h-1zM16,13h1v1h-1zM17,13h1v1h-1zM18,13h1v1h-1zM22,13h1v1h-1zM24,13h1v1h-1zM25,13h1v1h-1zM26,13h1v1h-1zM27,13h1v1h-1zM28,13h1v1h-1zM0,14h1v1h-1zM1,14h1v1h-1zM3,14h1v1h-1zM4,14h1v1h-1zM6,14h1v1h-1zM8,14h1v1h-1zM11,14h1v1h-1zM14,14h1v1h-1zM15,14h1v1h-1zM19,14h1v1h-1zM22,14h1v1h-1zM23,14h1v1h-1zM26,14h1v1h-1zM28,14h1v1h-1zM0,15h1v1h-1zM1,15h1v1h-1zM3,15h1v1h-1zM4,15h1v1h-1zM9,15h1v1h-1zM10,15h1v1h-1zM11,15h1v1h-1zM13,15h1v1h-1zM14,15h1v1h-1zM15,15h1v1h-1zM19,15h1v1h-1zM21,15h1v1h-1zM22,15h1v1h-1zM23,15h1v1h-1zM24,15h1v1h-1zM26,15h1v1h-1zM28,15h1v1h-1zM1,16h1v1h-1zM2,16h1v1h-1zM5,16h1v1h-1zM6,16h1v1h-1zM7,16h1v1h-1zM10,16h1v1h-1zM12,16h1v1h-1zM19,16h1v1h-1zM20,16h1v1h-1zM25,16h1v1h-1zM0,17h1v1h-1zM8,17h1v1h-1zM10,17h1v1h-1zM11,17h1v1h-1zM15,17h1v1h-1zM16,17h1v1h-1zM18,17h1v1h-1zM19,17h1v1h-1zM20,17h1v1h-1zM24,17h1v1h-1zM26,17h1v1h-1zM27,17h1v1h-1zM0,18h1v1h-1zM1,18h1v1h-1zM3,18h1v1h-1zM4,18h1v1h-1zM6,18h1v1h-1zM8,18h1v1h-1zM11,18h1v1h-1zM13,18h1v1h-1zM14,18h1v1h-1zM15,18h1v1h-1zM17,18h1v1h-1zM18,18h1v1h-1zM19,18h1v1h-1zM25,18h1v1h-1zM28,18h1v1h-1zM0,19h1v1h-1zM1,19h1v1h-1zM3,19h1v1h-1zM4,19h1v1h-1zM10,19h1v1h-1zM11,19h1v1h-1zM12,19h1v1h-1zM13,19h1v1h-1zM16,19h1v1h-1zM19,19h1v1h-1zM20,19h1v1h-1zM23,19h1v1h-1zM24,19h1v1h-1zM25,19h1v1h-1zM26,19h1v1h-1zM0,20h1v1h-1zM1,20h1v1h-1zM3,20h1v1h-1zM4,20h1v1h-1zM5,20h1v1h-1zM6,20h1v1h-1zM8,20h1v1h-1zM9,20h1v1h-1zM10,20h1v1h-1zM11,20h1v1h-1zM13,20h1v1h-1zM16,20h1v1h-1zM17,20h1v1h-1zM20,20h1v1h-1zM21,20h1v1h-1zM22,20h1v1h-1zM23,20h1v1h-1zM24,20h1v1h-1zM25,20h1v1h-1zM26,20h1v1h-1zM27,20h1v1h-1zM8,21h1v1h-1zM9,21h1v1h-1zM10,21h1v1h-1zM13,21h1v1h-1zM15,21h1v1h-1zM18,21h1v1h-1zM20,21h1v1h-1zM24,21h1v1h-1zM25,21h1v1h-1zM0,22h1v1h-1zM1,22h1v1h-1zM2,22h1v1h-1zM3,22h1v1h-1zM4,22h1v1h-1zM5,22h1v1h-1zM6,22h1v1h-1zM8,22h1v1h-1zM9,22h1v1h-1zM10,22h1v1h-1zM11,22h1v1h-1zM13,22h1v1h-1zM15,22h1v1h-1zM16,22h1v1h-1zM18,22h1v1h-1zM19,22h1v1h-1zM20,22h1v1h-1zM22,22h1v1h-1zM24,22h1v1h-1zM25,22h1v1h-1zM0,23h1v1h-1zM6,23h1v1h-1zM8,23h1v1h-1zM9,23h1v1h-1zM10,23h1v1h-1zM11,23h1v1h-1zM13,23h1v1h-1zM15,23h1v1h-1zM17,23h1v1h-1zM19,23h1v1h-1zM20,23h1v1h-1zM24,23h1v1h-1zM27,23h1v1h-1zM0,24h1v1h-1zM2,24h1v1h-1zM3,24h1v1h-1zM4,24h1v1h-1zM6,24h1v1h-1zM8,24h1v1h-1zM9,24h1v1h-1zM11,24h1v1h-1zM13,24h1v1h-1zM16,24h1v1h-1zM18,24h1v1h-1zM19,24h1v1h-1zM20,24h1v1h-1zM21,24h1v1h-1zM22,24h1v1h-1zM23,24h1v1h-1zM24,24h1v1h-1zM25,24h1v1h-1zM28,24h1v1h-1zM0,25h1v1h-1zM2,25h1v1h-1zM3,25h1v1h-1zM4,25h1v1h-1zM6,25h1v1h-1zM8,25h1v1h-1zM9,25h1v1h-1zM11,25h1v1h-1zM13,25h1v1h-1zM14,25h1v1h-1zM15,25h1v1h-1zM16,25h1v1h-1zM17,25h1v1h-1zM18,25h1v1h-1zM19,25h1v1h-1zM21,25h1v1h-1zM23,25h1v1h-1zM28,25h1v1h-1zM0,26h1v1h-1zM2,26h1v1h-1zM3,26h1v1h-1zM4,26h1v1h-1zM6,26h1v1h-1zM9,26h1v1h-1zM10,26h1v1h-1zM12,26h1v1h-1zM13,26h1v1h-1zM14,26h1v1h-1zM15,26h1v1h-1zM17,26h1v1h-1zM21,26h1v1h-1zM23,26h1v1h-1zM24,26h1v1h-1zM26,26h1v1h-1zM27,26h1v1h-1zM28,26h1v1h-1zM0,27h1v1h-1zM6,27h1v1h-1zM10,27h1v1h-1zM11,27h1v1h-1zM14,27h1v1h-1zM15,27h1v1h-1zM16,27h1v1h-1zM18,27h1v1h-1zM21,27h1v1h-1zM23,27h1v1h-1zM25,27h1v1h-1zM26,27h1v1h-1zM28,27h1v1h-1zM0,28h1v1h-1zM1,28h1v1h-1zM2,28h1v1h-1zM3,28h1v1h-1zM4,28h1v1h-1zM5,28h1v1h-1zM6,28h1v1h-1zM8,28h1v1h-1zM9,28h1v1h-1zM10,28h1v1h-1zM11,28h1v1h-1zM12,28h1v1h-1zM14,28h1v1h-1zM15,28h1v1h-1zM19,28h1v1h-1zM20,28h1v1h-1zM21,28h1v1h-1zM24,28h1v1h-1zM25,28h1v1h-1z";

function GoldFlourish({ flip = false }: { flip?: boolean }) {
  return (
    <div className="mx-auto flex w-full max-w-md items-center justify-center">
      <svg
        viewBox="0 0 560 36"
        className={`h-4 w-full max-w-[16rem] sm:h-5 sm:max-w-[20rem] ${flip ? "scale-y-[-1]" : ""}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={flip ? "gf2" : "gf1"} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C59B38" stopOpacity="0" />
            <stop offset="22%" stopColor="#C59B38" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#D7B254" stopOpacity="1" />
            <stop offset="78%" stopColor="#C59B38" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#C59B38" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0" y1="20" x2="560" y2="20" stroke={`url(#${flip ? "gf2" : "gf1"})`} strokeWidth="1.6" />
        <g transform="translate(280, 20)" fill="none" stroke="#C59B38" strokeWidth="1.8" strokeLinecap="round">
          <path d="M -86,0 C -62,0 -52,-14 -34,-14 C -20,-14 -14,-6 -18,2 C -22,9 -33,8 -34,1 C -35,-5 -24,-8 -14,-4 C -6,0 -2,-10 0,-14 C 2,-10 6,0 14,-4 C 24,-8 35,-5 34,1 C 33,8 22,9 18,2 C 14,-6 20,-14 34,-14 C 52,-14 62,0 86,0" />
          <path d="M -54,0 C -40,12 -22,12 -10,4 C -4,0 0,8 0,12 C 0,8 4,0 10,4 C 22,12 40,12 54,0" opacity="0.85" />
          <circle cx="0" cy="-16" r="2.4" fill="#C59B38" stroke="none" />
        </g>
      </svg>
    </div>
  );
}

export function CertificatePreviewSection({
  courseTitle,
  instructorName,
  durationLabel,
}: {
  courseTitle: string;
  instructorName?: string;
  durationLabel?: string;
}) {
  const faculty = instructorName?.trim() || "Er. Rohit Kumar";
  const serifFont = '"Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", serif';
  const scriptFont = '"Brush Script MT", "Segoe Script", "Palatino Linotype", Georgia, cursive';

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-[#101D36]">
            Official Certificate of Completion
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Preview of the verified credential awarded after completing the course, quizzes &amp; Admin evaluation.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0F6F63]">
          <ShieldCheck className="h-3.5 w-3.5" />
          QR-Verified Credential
        </span>
      </div>

      <div className="mt-5">
        {/* Outer Deep Navy Frame (A4 Landscape Rectangle on all viewports) */}
        <div
          className="relative mx-auto aspect-[1.414/1] w-full overflow-hidden rounded-lg bg-[#07253B] p-1.5 shadow-xl sm:p-3.5"
          style={{ fontFamily: serifFont }}
        >
          {/* Thin White Reveal + Warm Ivory Body */}
          <div className="relative flex h-full flex-col overflow-hidden border-[1.5px] border-white bg-gradient-to-br from-[#FDFCF9] via-[#FAF7F0] to-[#F3EFE4] p-1 sm:border-[3px] sm:p-3">
            {/* Top-Left Sweeping Teal-Navy-Gold Corner Ribbon */}
            <svg
              viewBox="0 0 260 200"
              className="pointer-events-none absolute top-0 left-0 h-11 w-16 sm:h-28 sm:w-40"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="certRibTL1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#042636" />
                  <stop offset="55%" stopColor="#0C5D6B" />
                  <stop offset="100%" stopColor="#28A9AB" />
                </linearGradient>
                <linearGradient id="certRibTL2" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#084454" />
                  <stop offset="50%" stopColor="#198D92" />
                  <stop offset="100%" stopColor="#76E3DC" />
                </linearGradient>
              </defs>
              <path d="M 0,0 L 240,0 C 150,48 85,105 0,185 Z" fill="url(#certRibTL1)" />
              <path d="M 0,0 L 170,0 C 115,62 72,108 0,152 Z" fill="url(#certRibTL2)" opacity="0.72" />
              <path d="M 240,0 C 150,48 85,105 0,185" fill="none" stroke="#C79F3E" strokeWidth="2.6" />
            </svg>

            {/* Bottom-Right Sweeping Teal-Navy-Gold Corner Ribbon */}
            <svg
              viewBox="0 0 260 200"
              className="pointer-events-none absolute right-0 bottom-0 h-11 w-16 sm:h-28 sm:w-40"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="certRibBR1" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#042636" />
                  <stop offset="55%" stopColor="#0C5D6B" />
                  <stop offset="100%" stopColor="#28A9AB" />
                </linearGradient>
                <linearGradient id="certRibBR2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#084454" />
                  <stop offset="50%" stopColor="#198D92" />
                  <stop offset="100%" stopColor="#76E3DC" />
                </linearGradient>
              </defs>
              <path d="M 260,200 L 20,200 C 110,152 175,95 260,15 Z" fill="url(#certRibBR1)" />
              <path d="M 260,200 L 90,200 C 145,138 188,92 260,48 Z" fill="url(#certRibBR2)" opacity="0.72" />
              <path d="M 20,200 C 110,152 175,95 260,15" fill="none" stroke="#C79F3E" strokeWidth="2.6" />
            </svg>

            {/* Double Gold Notched Border */}
            <div className="relative flex flex-1 flex-col border border-[#C59B38] p-0.5 sm:border-[1.5px] sm:p-1">
              {/* Corner Notches */}
              <span className="pointer-events-none absolute -top-[1.5px] -left-[1.5px] h-2 w-2 border-r border-b border-[#C59B38] rounded-br-sm sm:h-3.5 sm:w-3.5 sm:border-r-[1.5px] sm:border-b-[1.5px] sm:rounded-br-md" />
              <span className="pointer-events-none absolute -top-[1.5px] -right-[1.5px] h-2 w-2 border-l border-b border-[#C59B38] rounded-bl-sm sm:h-3.5 sm:w-3.5 sm:border-l-[1.5px] sm:border-b-[1.5px] sm:rounded-bl-md" />
              <span className="pointer-events-none absolute -bottom-[1.5px] -left-[1.5px] h-2 w-2 border-r border-t border-[#C59B38] rounded-tr-sm sm:h-3.5 sm:w-3.5 sm:border-r-[1.5px] sm:border-t-[1.5px] sm:rounded-tr-md" />
              <span className="pointer-events-none absolute -bottom-[1.5px] -right-[1.5px] h-2 w-2 border-l border-t border-[#C59B38] rounded-tl-sm sm:h-3.5 sm:w-3.5 sm:border-l-[1.5px] sm:border-t-[1.5px] sm:rounded-tl-md" />

              <div className="relative z-10 flex flex-1 flex-col justify-between border border-[#D4B257] px-2 py-1.5 sm:px-7 sm:py-5">
                {/* Brand Header */}
                <div className="text-center">
                  <div className="text-[9.5px] font-bold tracking-[0.06em] sm:text-xl">
                    <span className="text-[#0A2239]">WELLFIND </span>
                    <span className="text-[#1B8A8F]">ACADEMIC</span>
                  </div>
                  <div className="mx-auto mt-0.5 flex max-w-[170px] items-center justify-center gap-1.5 sm:mt-1 sm:max-w-md sm:gap-3">
                    <span className="h-px flex-1 bg-[#7A949E]/70" />
                    <span className="font-sans text-[4.5px] font-semibold tracking-[0.08em] text-[#243447] uppercase sm:text-[9.5px] sm:tracking-[0.2em]">
                      Skill &amp; Academic Excellence · Patna
                    </span>
                    <span className="h-px flex-1 bg-[#7A949E]/70" />
                  </div>
                </div>

                {/* Ornamental Flourishes + Certificate Title */}
                <div className="mt-0.5 text-center sm:mt-2">
                  <div className="origin-center scale-50 sm:scale-100">
                    <GoldFlourish />
                  </div>
                  <h3 className="my-0 text-[8.5px] font-bold tracking-[0.06em] text-[#0A2239] uppercase sm:my-0.5 sm:text-xl sm:tracking-[0.08em]">
                    Certificate of Completion
                  </h3>
                  <div className="origin-center scale-50 sm:scale-100">
                    <GoldFlourish flip />
                  </div>
                </div>

                {/* Recipient */}
                <div className="mt-0.5 text-center sm:mt-2">
                  <p className="text-[6px] italic text-[#243447] sm:text-xs">
                    This is proudly presented to
                  </p>
                  <div
                    className="mt-0 text-sm font-bold leading-tight text-[#0A2239] sm:mt-0.5 sm:text-3xl"
                    style={{ fontFamily: scriptFont }}
                  >
                    Student Name
                  </div>
                  <div className="mx-auto my-0.5 h-px w-3/4 max-w-md bg-gradient-to-r from-transparent via-[#C59B38] to-transparent sm:my-1.5 sm:h-[1.5px]" />
                </div>

                {/* Course Banner Plaque */}
                <div className="mt-0.5 text-center sm:mt-1">
                  <p className="text-[6px] italic text-[#243447] sm:text-xs">
                    for successfully completing the skill program
                  </p>
                  <div className="relative mx-auto mt-0.5 max-w-xl rounded-sm border border-[#1B8A8F]/40 bg-gradient-to-r from-[#D8ECEA] via-[#F2F8F7] to-[#D8ECEA] px-3 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_rgba(10,34,57,0.06)] sm:mt-2 sm:px-9 sm:py-2.5">
                    {/* Inner Gold Hairline */}
                    <div className="pointer-events-none absolute inset-[2px] border border-[#C59B38]/60 sm:inset-[3px]" />
                    {/* Corner Gold Brackets */}
                    <span className="pointer-events-none absolute -top-px -left-px h-1.5 w-1.5 border-t border-l border-[#C59B38] sm:h-2 sm:w-2 sm:border-t-2 sm:border-l-2" />
                    <span className="pointer-events-none absolute -top-px -right-px h-1.5 w-1.5 border-t border-r border-[#C59B38] sm:h-2 sm:w-2 sm:border-t-2 sm:border-r-2" />
                    <span className="pointer-events-none absolute -bottom-px -left-px h-1.5 w-1.5 border-b border-l border-[#C59B38] sm:h-2 sm:w-2 sm:border-b-2 sm:border-l-2" />
                    <span className="pointer-events-none absolute -bottom-px -right-px h-1.5 w-1.5 border-b border-r border-[#C59B38] sm:h-2 sm:w-2 sm:border-b-2 sm:border-r-2" />
                    {/* Side Diamond Accents */}
                    <span className="pointer-events-none absolute top-1/2 left-1.5 -translate-y-1/2 text-[5px] text-[#C59B38] sm:left-3 sm:text-[10px]">
                      ◆
                    </span>
                    <span className="pointer-events-none absolute top-1/2 right-1.5 -translate-y-1/2 text-[5px] text-[#C59B38] sm:right-3 sm:text-[10px]">
                      ◆
                    </span>
                    <div className="relative text-balance text-[7.5px] font-bold leading-tight text-[#0A2239] sm:text-[15px] sm:leading-snug">
                      {courseTitle}
                    </div>
                  </div>
                </div>

                {/* 3-Column Metadata Strip */}
                <div className="mx-auto mt-1 grid w-full max-w-lg grid-cols-3 divide-x divide-[#C59B38] text-center sm:mt-3">
                  <div className="px-0.5 sm:px-2">
                    <div className="text-[5.5px] italic text-[#243447] sm:text-[11px]">
                      Program Track
                    </div>
                    <div className="mt-0.5 break-words text-[6px] font-bold leading-tight text-[#0A2239] sm:text-xs">
                      {durationLabel || "3 Months Access"}
                    </div>
                  </div>
                  <div className="px-0.5 sm:px-2">
                    <div className="text-[5.5px] italic text-[#243447] sm:text-[11px]">
                      Performance
                    </div>
                    <div className="mt-0.5 text-[6px] font-bold leading-tight text-[#0A2239] sm:text-xs">
                      Evaluated
                    </div>
                  </div>
                  <div className="px-0.5 sm:px-2">
                    <div className="text-[5.5px] italic text-[#243447] sm:text-[11px]">
                      Quiz
                    </div>
                    <div className="mt-0.5 text-[6px] font-bold leading-tight text-[#0A2239] sm:text-xs">
                      Evaluated
                    </div>
                  </div>
                </div>

                {/* Footer: Signature (left) & Certificate ID + QR (right) */}
                <div className="mt-1 flex flex-row items-end justify-between gap-1.5 pt-0.5 sm:mt-3 sm:gap-3 sm:pt-1">
                  {/* Left: Signature */}
                  <div className="flex flex-col items-center text-center">
                    <svg
                      viewBox="0 0 210 68"
                      className="h-4 w-14 text-[#10253B] sm:h-11 sm:w-32"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M 18,54 C 12,32 34,8 58,4 C 76,1 80,22 60,34 C 44,44 26,44 22,52 C 38,38 56,30 64,46 C 68,54 78,48 84,38 C 88,32 92,46 98,46 C 104,46 110,32 114,22 C 110,34 112,48 122,46 C 130,44 138,36 146,42 C 154,48 176,40 198,36" />
                      <path d="M 4,64 C 58,56 128,48 186,44" strokeWidth="1.8" opacity="0.85" />
                    </svg>
                    <div className="h-px w-16 bg-[#8C9BA5] sm:w-36" />
                    <div className="mt-0.5 text-[6.5px] font-bold leading-tight text-[#0A2239] sm:mt-1 sm:text-sm">
                      {faculty}
                    </div>
                    <div className="text-[5px] italic text-[#243447] sm:text-[11px]">
                      Mentor / Academic Lead
                    </div>
                  </div>

                  {/* Right: Verify Text + QR */}
                  <div className="flex items-center justify-end gap-1.5 pr-3 sm:gap-3 sm:pr-6">
                    <div className="border-l border-[#C59B38] pl-1.5 text-right sm:pl-4">
                      <div className="text-[5px] italic leading-tight text-[#243447] sm:text-[11px]">
                        Certificate ID:{" "}
                        <span className="font-sans font-bold not-italic text-[#0A2239]">
                          WF-CERT-XXXXXX
                        </span>
                      </div>
                      <div className="mt-0.5 text-[5px] italic leading-tight text-[#243447] sm:text-[11px]">
                        Verify at: wellfindacademic.com/verify
                      </div>
                    </div>
                    <div className="rounded border border-[#0A2239]/15 bg-white p-0.5 shadow-2xs sm:p-1">
                      <svg
                        viewBox="0 0 29 29"
                        className="h-6 w-6 text-[#0A2239] sm:h-14 sm:w-14"
                        shapeRendering="crispEdges"
                        aria-label="Certificate Verification QR Code"
                      >
                        <rect width="29" height="29" fill="#ffffff" />
                        <path d={VERIFY_QR_PATH} fill="currentColor" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
