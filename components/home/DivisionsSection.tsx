import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DIVISIONS = [
  {
    name: "Wellfind Kids",
    classes: "Nursery · LKG · UKG",
    text: "Play-based learning at home for our youngest learners.",
    points: [
      "Teacher Didi comes to your home in Patna",
      "Our own learning kit: play, stories, colours and songs",
      "Pencil grip, first writing and good habits",
    ],
    image: {
      src: "/kids/moment-play.jpg",
      alt: "Teacher Didi and a young child learning shapes and colours through play at home",
      className: "object-cover",
    },
    href: "/kids",
    cta: "Explore Wellfind Kids",
    icon: Baby,
    card: "border-[#F5D36B] bg-[#FFF9E8]",
    tile: "bg-[#FFE08A] text-[#101D36]",
  },
  {
    name: "Wellfind Academic",
    classes: "Class 1 to 10",
    text: "One-to-one home tuition for school students, managed from start to progress review.",
    points: [
      "Assessment before we begin, then a matched teacher",
      "2-day demo, structured classes and weekly practice",
      "CBSE, ICSE and Bihar Board",
    ],
    image: {
      src: "/class-6-to-8.png",
      alt: "Smiling school student holding books, ready for Class 1 to 10 home tuition",
      className: "object-contain object-bottom pt-3",
    },
    href: "/classes",
    cta: "Explore Academic Classes",
    icon: GraduationCap,
    card: "border-[#9FE3D8] bg-[#F0FCF9]",
    tile: "bg-[#35D0BA] text-[#101D36]",
  },
];

export function DivisionsSection() {
  return (
    <section id="divisions" className="border-b border-[#D7E2EE] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="One Wellfind, two divisions"
          title="Home learning from Nursery to Class 10"
          description="Young children and school students learn differently, so we manage them separately. Choose your child's stage."
          className="!mb-8 sm:!mb-10"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {DIVISIONS.map(({ icon: Icon, ...division }) => (
            <article key={division.name} className={`flex flex-col rounded-3xl border p-6 sm:p-8 ${division.card}`}>
              <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-white">
                <Image
                  src={division.image.src}
                  alt={division.image.alt}
                  fill
                  sizes="(min-width: 1152px) 480px, (min-width: 768px) 45vw, 90vw"
                  className={division.image.className}
                />
              </div>
              <div className="flex items-center gap-4">
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${division.tile}`}>
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold text-[#101D36] sm:text-2xl">{division.name}</h3>
                  <p className="text-sm font-bold text-[#0F6F63]">{division.classes}</p>
                </div>
              </div>
              <p className="mt-5 text-base text-[#344054]">{division.text}</p>
              <ul className="mt-4 flex-1 space-y-2.5">
                {division.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm text-[#344054]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00897B]" strokeWidth={3} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={division.href}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#101D36] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1B2B47] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D0BA]"
              >
                {division.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-[#53647D]">Images are illustrative.</p>
      </div>
    </section>
  );
}
