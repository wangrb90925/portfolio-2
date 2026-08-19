import { siteConfig } from "@/constants/site";

export function createPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.tagline,
    url: siteConfig.url,
    email: siteConfig.email,
    sameAs: [siteConfig.social.github],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dalian",
      addressCountry: "CN",
    },
  };
}

export function createWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}
