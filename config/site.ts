/** Contact constants: import these (or use siteConfig.contact) instead of hardcoding. */
export const CONTACT_EMAIL = "contact@wellfindacademic.com";
export const CONTACT_PHONE_DISPLAY = "+91 9625975834";
export const CONTACT_PHONE_E164 = "+919625975834";
export const CONTACT_PHONE_SCHEMA = "+91-9625975834";
export const CONTACT_WHATSAPP_NUMBER = "919625975834";
export const WHATSAPP_BASE_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`;
export const PHONE_HREF = `tel:${CONTACT_PHONE_E164}`;

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  subTagline: string;
  description: string;
  url: string;
  /** Other names people use for the brand; sent to search engines. */
  alternateNames: string[];
  /** Official profiles only. They appear in the footer and in structured data once added. */
  socialLinks: Array<{ label: string; url: string }>;
  ogImage: string;
  contact: {
    // Contact details are strictly environment-configured to avoid publishing unconfirmed contact details
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    leadEndpoint: string | null;
  };
  /** An entry with `children` is a dropdown group; otherwise it is a link. */
  navigation: Array<{
    title: string;
    href?: string;
    children?: Array<{ title: string; href: string; description: string }>;
  }>;
  serviceAreas: Array<{
    name: string;
    slug: string;
    href: string;
    shortDescription: string;
  }>;
  classes: Array<{
    label: string;
    slug: string;
    href: string;
    category: "pre-primary" | "primary" | "middle" | "secondary";
    /** Nursery to UKG are Wellfind Kids; Class 1 to 10 are Wellfind Academic. */
    division: "kids" | "academic";
  }>;
}

export const siteConfig: SiteConfig = {
  name: "Wellfind Academic",
  shortName: "Wellfind",
  tagline: "One-to-One Education, Managed by Wellfind",
  subTagline:
    "Nursery se Class 10 tak: chhote bachchon ke liye Wellfind Kids aur Class 1 se 10 ke liye Wellfind Academic, Patna mein.",
  description:
    "Managed one-to-one home learning in Patna: Wellfind Kids for Nursery, LKG and UKG, and Wellfind Academic for Class 1 to 10.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.wellfindacademic.com",
  alternateNames: ["Wellfind", "WellfindAcademic"],
  socialLinks: [
    { label: "Instagram", url: "https://www.instagram.com/wellfindacademic" },
    { label: "Facebook", url: "https://www.facebook.com/wellfindacademic" },
    { label: "YouTube", url: "https://www.youtube.com/@wellfindacademic" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/wellfind-academic" },
    { label: "Google", url: "https://share.google/VYLvjHyg0EhdJQbeX" },
  ],
  ogImage: "https://www.wellfindacademic.com/OG-Image-v2.png",
  contact: {
    // Single source of truth for contact details (do not hardcode elsewhere).
    phone: CONTACT_PHONE_DISPLAY,
    whatsapp: CONTACT_WHATSAPP_NUMBER,
    email: CONTACT_EMAIL,
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS || null,
    leadEndpoint: process.env.NEXT_PUBLIC_LEAD_ENDPOINT || null,
  },
  navigation: [
    { title: "Home", href: "/" },
    { title: "Kids", href: "/kids" },
    {
      title: "Programs",
      children: [
        { title: "Academic Classes", href: "/classes", description: "Class 1 se 10 home tuition" },
        { title: "Skill-Based Courses", href: "/courses", description: "Coding, video editing & career skills" },
        { title: "Growth Checkup", href: "/student-growth-checkup", description: "Bachche ka level jaanein" },
        { title: "Blogs", href: "/blogs", description: "Study tips, exam guides & parenting" },
      ],
    },
    { title: "Teacher", href: "/join-as-teacher" },
    { title: "Contact", href: "/contact" },
    {
      title: "About",
      children: [
        { title: "About Us", href: "/about", description: "Wellfind ke baare mein" },
        { title: "Feedback", href: "/feedback", description: "Apni raay batayein" },
      ],
    },
  ],
  serviceAreas: [
    {
      name: "Boring Road",
      slug: "boring-road",
      href: "/patna/boring-road",
      shortDescription:
        "Academic coaching support along Boring Road, Canal Road, and Anandpuri.",
    },
    {
      name: "Kankarbagh",
      slug: "kankarbagh",
      href: "/patna/kankarbagh",
      shortDescription:
        "Tutors available across colonies and sectors in Kankarbagh.",
    },
    {
      name: "Bailey Road",
      slug: "bailey-road",
      href: "/patna/bailey-road",
      shortDescription:
        "Tutors serving families along Bailey Road, Jagdeo Path, and Raja Bazar.",
    },
    {
      name: "Patliputra",
      slug: "patliputra",
      href: "/patna/patliputra",
      shortDescription:
        "Academic support across Patliputra Colony and surrounding sectors.",
    },
    {
      name: "Danapur",
      slug: "danapur",
      href: "/patna/danapur",
      shortDescription:
        "Tutor matching for Danapur Cantt, Khagaul Road, and Saguna Mor areas.",
    },
    {
      name: "Kadamkuan",
      slug: "kadamkuan",
      href: "/patna/kadamkuan",
      shortDescription:
        "Tutoring services for Nala Road, Sahityakar Colony, and Kadamkuan.",
    },
    {
      name: "Khagaul",
      slug: "khagaul",
      href: "/patna/khagaul",
      shortDescription:
        "Academic support for families in Khagaul and Railway Colony.",
    },
    {
      name: "Phulwari Sharif",
      slug: "phulwari-sharif",
      href: "/patna/phulwari-sharif",
      shortDescription:
        "One-to-one learning for students across Phulwari Sharif and AIIMS Road.",
    },
    {
      name: "Rajapull",
      slug: "rajapull",
      href: "/patna/rajapull",
      shortDescription:
        "Tuition services connecting central Bailey Road and Rajapull.",
    },
    {
      name: "Saguna Mor",
      slug: "saguna-mor",
      href: "/home-tutor-in-saguna-mor-patna",
      shortDescription:
        "Home tutors for families around Saguna Mor, Danapur and the Khagaul Road corridor.",
    },
    {
      name: "Patna (Central)",
      slug: "patna",
      href: "/patna",
      shortDescription:
        "Comprehensive tutoring assistance across central Patna residential hubs.",
    },
    {
      name: "Rajendra Nagar",
      slug: "rajendra-nagar",
      href: "/patna/rajendra-nagar",
      shortDescription:
        "Dedicated tutor matching around Arya Kumar Road and Dinkar Golambar.",
    },
  ],
  classes: [
    { label: "Nursery", slug: "nursery", href: "/kids", category: "pre-primary", division: "kids" },
    { label: "LKG", slug: "lkg", href: "/kids", category: "pre-primary", division: "kids" },
    { label: "UKG", slug: "ukg", href: "/kids", category: "pre-primary", division: "kids" },
    { label: "Class 1", slug: "class-1", href: "/classes/class-1", category: "primary", division: "academic" },
    { label: "Class 2", slug: "class-2", href: "/classes/class-2", category: "primary", division: "academic" },
    { label: "Class 3", slug: "class-3", href: "/classes/class-3", category: "primary", division: "academic" },
    { label: "Class 4", slug: "class-4", href: "/classes/class-4", category: "primary", division: "academic" },
    { label: "Class 5", slug: "class-5", href: "/classes/class-5", category: "primary", division: "academic" },
    { label: "Class 6", slug: "class-6", href: "/classes/class-6", category: "middle", division: "academic" },
    { label: "Class 7", slug: "class-7", href: "/classes/class-7", category: "middle", division: "academic" },
    { label: "Class 8", slug: "class-8", href: "/classes/class-8", category: "middle", division: "academic" },
    { label: "Class 9", slug: "class-9", href: "/classes/class-9", category: "secondary", division: "academic" },
    { label: "Class 10", slug: "class-10", href: "/classes/class-10", category: "secondary", division: "academic" },
  ],
};

export const kidsClasses = siteConfig.classes.filter((item) => item.division === "kids");
export const academicClasses = siteConfig.classes.filter((item) => item.division === "academic");

/** Nursery, LKG and UKG belong to Wellfind Kids (same rule as the API). */
export function isKidsClass(studentClass: string): boolean {
  return /^(nursery|lkg|ukg)$/i.test(studentClass.trim());
}

export function getWhatsAppUrl(customMessage?: string): string | null {
  if (!siteConfig.contact.whatsapp) return null;
  const cleanNumber = siteConfig.contact.whatsapp.replace(/\D/g, "");
  if (!cleanNumber) return null;
  if (!customMessage) {
    return `https://wa.me/${cleanNumber}`;
  }
  const text = encodeURIComponent(customMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function getPhoneUrl(): string | null {
  if (!siteConfig.contact.phone) return null;
  const cleanNumber = siteConfig.contact.phone.replace(/[^\d+]/g, "");
  if (!cleanNumber) return null;
  if (!cleanNumber.startsWith("+")) {
    return cleanNumber.startsWith("91") ? `tel:+${cleanNumber}` : `tel:+91${cleanNumber}`;
  }
  return `tel:${cleanNumber}`;
}
