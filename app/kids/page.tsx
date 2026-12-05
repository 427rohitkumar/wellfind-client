import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Baby,
  BookOpen,
  HandHeart,
  Heart,
  Music,
  Package,
  Palette,
  PencilLine,
  Phone,
  Play,
  NotebookPen,
  PenTool,
  Shapes,
  Smile,
  Sparkles,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl, getPhoneUrl } from "@/config/site";
import { JsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/components/JsonLd";
import {
  KIDS_WHATSAPP_MESSAGE,
  kidsFaqs,
  kidsSteps,
  ukgAreas,
  kidsOgImage,
  kidsPhotos,
  kidsVideo,
} from "@/content/kids";
import { KidsEnquiryForm } from "@/components/kids/KidsEnquiryForm";

const TITLE = "Wellfind Kids | Nursery, LKG & UKG Home Learning in Patna";
const DESCRIPTION =
  "Wellfind Kids: play-based learning at home in Patna for Nursery, LKG and UKG. Teacher Didi, our own learning kit, and learning that feels like play.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Wellfind Kids",
    "nursery home tuition in Patna",
    "LKG home tutor Patna",
    "UKG home tutor Patna",
    "play based learning at home",
  ],
  alternates: { canonical: "/kids" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/kids`,
    images: [kidsOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [kidsOgImage],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Wellfind Kids",
  brand: { "@type": "Brand", name: "Wellfind Kids", alternateName: "WellfindKids" },
  serviceType: "Play-based home learning for Nursery, LKG and UKG",
  audience: { "@type": "EducationalAudience", educationalRole: "student", audienceType: "Nursery, LKG and UKG children" },
  description: DESCRIPTION,
  url: `${siteConfig.url}/kids`,
  image: `${siteConfig.url}${kidsOgImage.url}`,
  provider: { "@id": `${siteConfig.url}/#organization` },
  areaServed: { "@type": "City", name: "Patna" },
};

/** A real photo when a path is set in content/kids.ts, otherwise a soft illustrated tile. */
function Photo({
  src,
  alt,
  icon: Icon,
  className = "",
  tone,
  priority = false,
}: {
  src: string;
  alt: string;
  icon: LucideIcon;
  className?: string;
  tone: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden ${tone} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center">
          <Icon className="h-1/3 w-1/3 text-[#101D36]/70" strokeWidth={1.25} aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

function KidsCta({ location }: { location: string }) {
  const whatsapp = getWhatsAppUrl(KIDS_WHATSAPP_MESSAGE);
  const phone = getPhoneUrl();

  return (
    <div className="flex justify-center gap-2 sm:gap-3" data-track-location={location}>
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full whitespace-nowrap bg-[#25D366] px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-[#20BA59] sm:min-h-12 sm:gap-2 sm:px-6 sm:py-3 sm:text-base transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          WhatsApp karein
        </a>
      )}
      {phone && (
        <a
          href={phone}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-[#101D36] bg-white whitespace-nowrap px-4 py-2 text-sm font-bold text-[#101D36] sm:min-h-12 sm:gap-2 sm:px-6 sm:py-3 sm:text-base transition-transform hover:scale-105"
        >
          <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          Call karein
        </a>
      )}
    </div>
  );
}

const PEOPLE = [
  { name: "Teacher Didi", feeling: "Apnapan", src: kidsPhotos.teacher, icon: HandHeart, tone: "bg-[#FFE08A]", alt: "Wellfind Kids Teacher Didi bachche ke saath khelte hue" },
  { name: "Bachcha", feeling: "Khushi", src: kidsPhotos.child, icon: Smile, tone: "bg-[#B8F0E6]", alt: "Learning kit ke saath hanste hue seekhta bachcha" },
  { name: "Maa", feeling: "Bharosa", src: kidsPhotos.mother, icon: Heart, tone: "bg-[#FFC9C9]", alt: "Bachche ko seekhte dekh muskurati maa" },
];

const JOURNEY = [
  { emoji: "🙈", label: "Jhijhak", tone: "bg-slate-200" },
  { emoji: "🧸", label: "Khel", tone: "bg-[#FFE08A]" },
  { emoji: "🤔", label: "Sawaal", tone: "bg-[#B8F0E6]" },
  { emoji: "🥰", label: "Pyaar", tone: "bg-[#FFC9C9]" },
];

const KIT = [
  { from: "Rang", to: "Ginti", icon: Palette, tone: "bg-[#FFC9C9]" },
  { from: "Kahani", to: "Akshar", icon: BookOpen, tone: "bg-[#FFE08A]" },
  { from: "Khel", to: "Aakar", icon: Shapes, tone: "bg-[#B8F0E6]" },
  { from: "Gaane", to: "Naye shabd", icon: Music, tone: "bg-[#D9D2FF]" },
];

const HABITS = [
  { emoji: "🙏", label: "Namaste" },
  { emoji: "🧺", label: "Saman sametna" },
  { emoji: "🍎", label: "Baant kar khana" },
  { emoji: "🗣️", label: "Khul kar bolna" },
];

const MOMENTS = [
  { src: kidsPhotos.momentKit, icon: Package, tone: "bg-[#D9D2FF]", caption: "Kit khuli", alt: "Bachcha apni Wellfind Kids learning kit kholte hue" },
  { src: kidsPhotos.momentPlay, icon: Shapes, tone: "bg-[#B8F0E6]", caption: "Khel shuru", alt: "Ghar par khel khel mein padhai" },
  { src: kidsPhotos.momentDoll, icon: Baby, tone: "bg-[#FFE08A]", caption: "Ek, do, teen…", alt: "Bachcha apni gudiya ko ginti sikhate hue" },
];

const WRITING = [
  { src: kidsPhotos.writeGrip, icon: PencilLine, tone: "bg-[#FFE08A]", caption: "Pencil pakadna", alt: "Teacher Didi bachche ko pencil pakadna sikhate hue" },
  { src: kidsPhotos.writeTrace, icon: PenTool, tone: "bg-[#B8F0E6]", caption: "Likhna seekhna", alt: "Teacher Didi bachche ko likhna sikhate hue" },
  { src: kidsPhotos.writeSelf, icon: NotebookPen, tone: "bg-[#FFC9C9]", caption: "Khud likhna", alt: "Bachcha apni copy mein khud likhte hue" },
];

const heading = "text-center text-3xl font-extrabold text-[#101D36] sm:text-4xl";
const section = "px-4 py-14 sm:py-20";

export default function WellfindKidsPage() {
  return (
    <div className="bg-[#FFF9F0] pb-20 md:pb-0">
      <JsonLd
        data={[
          serviceJsonLd,
          buildBreadcrumbJsonLd([{ name: "Wellfind Kids", path: "/kids" }]),
          buildFaqJsonLd(kidsFaqs),
        ]}
      />

      <section id="kids-hero" className={section}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6 text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#FFE08A] px-4 py-1.5 text-sm font-bold text-[#101D36]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Nursery · LKG · UKG
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-[#101D36] sm:text-6xl">
              Wellfind Kids
              <span className="mt-2 block text-2xl text-[#0F6F63] sm:text-3xl">
                Ghar par play-based learning, Patna
              </span>
            </h1>
            <KidsCta location="kids_hero" />
          </div>
          <Photo
            src={kidsPhotos.hero}
            alt="Wellfind Kids: Teacher Didi, bachcha aur maa ghar par saath seekhte hue"
            icon={HandHeart}
            tone="bg-gradient-to-br from-[#FFC9C9] via-[#FFE08A] to-[#B8F0E6]"
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-[3rem] shadow-xl"
            priority
          />
        </div>
      </section>

      <section id="kids-bond" aria-labelledby="bond-title" className={`${section} bg-white`}>
        <h2 id="bond-title" className={heading}>Teen dil, ek rishta</h2>
        <ul className="mx-auto mt-10 grid max-w-4xl items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {PEOPLE.map((person, i) => (
            <React.Fragment key={person.name}>
              {i > 0 && (
                <li aria-hidden="true" className="flex justify-center">
                  <Heart className="h-9 w-9 animate-pulse fill-[#FF6B6B] text-[#FF6B6B] motion-reduce:animate-none" />
                </li>
              )}
              <li className="flex flex-col items-center gap-3">
                <Photo
                  src={person.src}
                  alt={person.alt}
                  icon={person.icon}
                  tone={person.tone}
                  className="h-44 w-44 rounded-full border-8 border-white shadow-lg"
                />
                <p className="text-sm font-semibold text-[#53647D]">{person.name}</p>
                <p className="text-2xl font-extrabold text-[#101D36]">{person.feeling}</p>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </section>

      <section id="kids-journey" aria-labelledby="journey-title" className={section}>
        <h2 id="journey-title" className={heading}>Jhijhak se pyaar tak</h2>
        <ol className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
          {JOURNEY.map((step, i) => (
            <li key={step.label} className="flex flex-col items-center gap-3">
              <span className={`flex h-28 w-28 items-center justify-center rounded-full text-5xl ${step.tone}`} aria-hidden="true">
                {step.emoji}
              </span>
              <span className="text-lg font-bold text-[#101D36]">
                {i + 1}. {step.label}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="kids-manage" aria-labelledby="manage-title" className={`${section} bg-white`}>
        <h2 id="manage-title" className={heading}>Nursery, LKG, UKG: hum kaise manage karte hain</h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kidsSteps.map((step, i) => (
            <li key={step.title} className="rounded-3xl bg-[#FFF9F0] p-6 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#FFE08A] text-lg font-extrabold text-[#101D36]">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-[#101D36]">{step.title}</h3>
              <p className="mt-2 text-sm text-[#344054]">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="kids-video" aria-labelledby="video-title" className={`${section} bg-[#101D36]`}>
        <h2 id="video-title" className="text-center text-3xl font-extrabold text-white sm:text-4xl">
          Ek jhalak
        </h2>
        <div className="mx-auto mt-8 aspect-video max-w-4xl overflow-hidden rounded-3xl bg-[#1E3154] shadow-2xl">
          {kidsVideo.src ? (
            <video
              controls
              playsInline
              preload="metadata"
              poster={kidsVideo.poster || undefined}
              aria-label="Wellfind Kids video"
              className="h-full w-full object-cover"
            >
              <source src={kidsVideo.src} />
            </video>
          ) : (
            <div className="relative flex h-full flex-col items-center justify-center gap-4 text-white">
              {kidsVideo.poster && (
                <Image src={kidsVideo.poster} alt="" fill sizes="(min-width: 1024px) 56rem, 100vw" className="object-cover brightness-50" />
              )}
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#FF6B6B]">
                <Play className="h-9 w-9 fill-white" aria-hidden="true" />
              </span>
              <p className="relative font-bold">Video jald aa raha hai</p>
            </div>
          )}
        </div>
      </section>

      <section id="kids-kit" aria-labelledby="kit-title" className={section}>
        <h2 id="kit-title" className={heading}>Hamari learning kit</h2>
        <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
          {KIT.map(({ from, to, icon: Icon, tone }) => (
            <li key={from} className={`flex flex-col items-center gap-3 rounded-3xl p-6 text-center ${tone}`}>
              <Icon className="h-16 w-16 text-[#101D36]" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-lg font-extrabold text-[#101D36]">
                {from} → {to}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="kids-writing" aria-labelledby="writing-title" className={`${section} bg-white`}>
        <h2 id="writing-title" className={heading}>Khel ke saath likhna bhi</h2>
        <ol className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          {WRITING.map((step, i) => (
            <li key={step.caption}>
              <figure>
                <Photo src={step.src} alt={step.alt} icon={step.icon} tone={step.tone} className="aspect-[4/3] rounded-3xl" />
                <figcaption className="mt-3 text-center text-lg font-bold text-[#101D36]">
                  {i + 1}. {step.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>

      <section id="ukg" aria-labelledby="ukg-title" className={`${section} scroll-mt-20`}>
        <h2 id="ukg-title" className={heading}>UKG: Class 1 ki taiyaari</h2>
        <ul className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {ukgAreas.map((area) => (
            <li key={area.subject} className="rounded-2xl bg-white p-5 shadow-sm sm:last:col-span-2">
              <h3 className="font-extrabold text-[#101D36]">{area.subject}</h3>
              <p className="mt-1 text-sm text-[#344054]">{area.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="kids-habits" aria-labelledby="habits-title" className={section}>
        <h2 id="habits-title" className={heading}>Achhi aadatein</h2>
        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-5 sm:grid-cols-4">
          {HABITS.map((habit) => (
            <li key={habit.label} className="flex flex-col items-center gap-3 text-center">
              <span className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-[#FFF1D6] text-5xl" aria-hidden="true">
                {habit.emoji}
              </span>
              <span className="font-bold text-[#101D36]">{habit.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="kids-moments" aria-labelledby="moments-title" className={section}>
        <h2 id="moments-title" className={heading}>Chhote pal, badi khushi</h2>
        <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          {MOMENTS.map((moment) => (
            <li key={moment.caption}>
              <figure>
                <Photo
                  src={moment.src}
                  alt={moment.alt}
                  icon={moment.icon}
                  tone={moment.tone}
                  className="aspect-[4/3] rounded-3xl"
                />
                <figcaption className="mt-3 text-center text-lg font-bold text-[#101D36]">
                  {moment.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section id="kids-enquiry" aria-labelledby="enquiry-title" className={`${section} scroll-mt-20`}>
        <h2 id="enquiry-title" className={heading}>Apne bachche ke liye enquiry</h2>
        <div className="mx-auto mt-8 max-w-2xl">
          <KidsEnquiryForm />
        </div>
      </section>

      <section id="kids-faq" aria-labelledby="faq-title" className={`${section} bg-white`}>
        <h2 id="faq-title" className={heading}>Maa ke sawaal</h2>
        <div className="mx-auto mt-8 max-w-2xl space-y-3">
          {kidsFaqs.map((faq) => (
            <details key={faq.question} className="rounded-2xl bg-[#FFF9F0] p-4">
              <summary className="cursor-pointer font-bold text-[#101D36]">{faq.question}</summary>
              <p className="mt-2 text-[#344054]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kids-cta" aria-labelledby="cta-title" className={`${section} bg-[#FFE08A]`}>
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 id="cta-title" className={heading}>Padhai se pehla rishta, pyaar ka</h2>
          <KidsCta location="kids_final" />
          <p className="font-semibold text-[#101D36]">
            Bachcha Class 1 se 10 mein hai?{" "}
            <Link href="/classes" className="underline">Wellfind Academic dekhein</Link>
          </p>
          <p className="text-xs text-[#344054]">Tasveerein sirf samjhane ke liye hain (illustrative images).</p>
        </div>
      </section>

      {/* Always-visible CTA on phones */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 p-2 md:hidden">
        <KidsCta location="kids_sticky" />
      </div>
    </div>
  );
}
