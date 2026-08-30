import type { Metadata } from "next";
import { site } from "@/content/site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  ogTitle?: string;
};

export function buildMetadata({
  title,
  description,
  path = "",
  ogTitle,
}: BuildMetadataInput): Metadata {
  const url = `${site.url}${path}`;
  const fullTitle =
    title === site.name ? title : `${title} | Voice Talent International`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle ?? fullTitle,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? fullTitle,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    alternateName: ["VTI", site.legalName, "Voice Talent, LLC"],
    description: site.description,
    url: site.url,
    telephone: site.phone.display,
    email: site.email,
    founder: {
      "@type": "Person",
      name: site.founder.name,
      jobTitle: site.founder.title,
      email: site.email,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1} ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "US",
    },
    areaServed: "United States",
    serviceType: [
      "Professional commencement name reading",
      "University graduation name reading",
      "Live announcement reading",
      "Recorded name reading",
      "Commencement planning and logistics",
    ],
  };
}
