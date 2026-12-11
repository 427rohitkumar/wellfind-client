import { siteConfig, CONTACT_EMAIL, CONTACT_PHONE_SCHEMA } from "@/config/site";
import { SEO_LOCALITIES, SEO_CITY, type SeoFaq } from "@/data/seo-locations";
import {
  googleReviewsSummary,
  type GoogleReview,
} from "@/content/googleReviews";

type JsonLdObject = Record<string, unknown>;

/** Serialises JSON-LD safely for inline <script> (escapes "<" to avoid breaking out of the tag). */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const json = JSON.stringify(data).replace(/</g, "\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

const abs = (path: string) =>
  path.startsWith("http") ? path : `${siteConfig.url}${path}`;

export function buildOrganizationJsonLd(): JsonLdObject {
  const areaServed = SEO_LOCALITIES.map((locality) => ({
    "@type": "Place",
    name: `${locality.name}, ${SEO_CITY}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO_CITY,
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
  }));

  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    brand: [
      { "@type": "Brand", name: siteConfig.name },
      { "@type": "Brand", name: "Wellfind Kids", url: abs("/kids") },
    ],
    ...(siteConfig.socialLinks.length
      ? { sameAs: siteConfig.socialLinks.map((profile) => profile.url) }
      : {}),
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    image: siteConfig.ogImage,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE_SCHEMA,
    priceRange: "₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewsSummary.averageRating,
      reviewCount: googleReviewsSummary.totalReviews,
      bestRating: 5,
      worstRating: 1,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home learning divisions",
      itemListElement: [
        ["Wellfind Kids", "Play-based home learning for Nursery, LKG and UKG", "/kids"],
        ["Wellfind Academic", "One-to-one home tuition for Class 1 to 10", "/classes"],
      ].map(([name, description, path]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, description, url: abs(path) },
      })),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO_CITY,
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: SEO_CITY,
        address: {
          "@type": "PostalAddress",
          addressLocality: SEO_CITY,
          addressRegion: "Bihar",
          addressCountry: "IN",
        },
      },
      ...areaServed,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: CONTACT_PHONE_SCHEMA,
      email: CONTACT_EMAIL,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

/** Tells search engines the site name, so "Wellfind" is read as a brand and not a typo. */
export function buildWebSiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function buildFaqJsonLd(faqs: SeoFaq[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path?: string }>
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(item.path ? { item: abs(item.path) } : {}),
      })
    ),
  };
}

export function buildServiceJsonLd(params: {
  name: string;
  description: string;
  path: string;
  areaName: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    serviceType: "One-to-one home tuition",
    description: params.description,
    url: abs(params.path),
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: {
      "@type": "Place",
      name: params.areaName,
      address: {
        "@type": "PostalAddress",
        addressLocality: SEO_CITY,
        addressRegion: "Bihar",
        addressCountry: "IN",
      },
    },
  };
}

export function buildVideoJsonLd(params: {
  name: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl: string;
  embedUrl: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: params.name,
    description: params.description,
    thumbnailUrl: [params.thumbnailUrl],
    uploadDate: params.uploadDate,
    contentUrl: params.contentUrl,
    embedUrl: params.embedUrl,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function buildReviewsJsonLd(
  reviews: GoogleReview[],
  summary: { averageRating: number; totalReviews: number }
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: summary.averageRating,
      reviewCount: summary.totalReviews,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.reviewerName,
      },
      datePublished: r.createTime.split("T")[0],
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      ...(r.comment ? { reviewBody: r.comment } : {}),
    })),
  };
}
