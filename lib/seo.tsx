/**
 * SEO Utilities
 *
 * Centralized SEO configuration and JSON-LD schema generators.
 */

import type { Metadata } from "next";

/**
 * Site-wide SEO configuration
 */
export const siteConfig = {
  name: "ScottBertrand",
  description:
    "Brand & Web Systems that convert. Strategic design and development for businesses ready to scale.",
  url: "https://scottbertrand.com",
  locale: "en_CA",
  author: {
    name: "Scott Bertrand",
    email: "hello@scottbertrand.com",
    url: "https://scottbertrand.com/about",
  },
  social: {
    twitter: "@scottbertrand",
    linkedin: "scottbertrand",
  },
};

/**
 * Default metadata for pages
 */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "web design",
    "brand systems",
    "web development",
    "conversion optimization",
    "design systems",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/og-image.png"],
    creator: siteConfig.social.twitter,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

/**
 * Generate page-specific metadata
 */
export function generatePageMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image || "/og-image.png";

  return {
    title,
    description,
    robots: noIndex ? { index: false, follow: false } : undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      title,
      description,
      images: [ogImage],
    },
  };
}

/**
 * JSON-LD Schema: Organization
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    founder: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.author.email,
      contactType: "customer service",
    },
    sameAs: [
      `https://twitter.com/${siteConfig.social.twitter.replace("@", "")}`,
      `https://linkedin.com/in/${siteConfig.social.linkedin}`,
    ],
  };
}

/**
 * JSON-LD Schema: Person (for About page)
 */
export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.author.url,
    jobTitle: "Brand & Web Systems Designer",
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    sameAs: [
      `https://twitter.com/${siteConfig.social.twitter.replace("@", "")}`,
      `https://linkedin.com/in/${siteConfig.social.linkedin}`,
    ],
  };
}

/**
 * JSON-LD Schema: Service
 */
export function generateServiceSchema({
  name,
  description,
  provider = siteConfig.name,
}: {
  name: string;
  description: string;
  provider?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: provider,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "Country",
      name: "Canada",
    },
    serviceType: "Web Design and Development",
  };
}

/**
 * JSON-LD Schema: CreativeWork / Case Study
 */
export function generateCaseStudySchema({
  title,
  description,
  datePublished,
  url,
  image,
}: {
  title: string;
  description: string;
  datePublished: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    datePublished,
    url,
    image: image || `${siteConfig.url}/og-image.png`,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

/**
 * JSON-LD Schema: WebPage
 */
export function generateWebPageSchema({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

/**
 * JSON-LD Script Component
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
