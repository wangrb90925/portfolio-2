import { siteConfig } from "@/constants/site";

export function createPersonJsonLd() {
  const [locality, countryName] = siteConfig.location.split(", ");

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    jobTitle: "Full Stack Developer",
    url: siteConfig.url,
    email: siteConfig.email,
    knowsLanguage: ["es", "en"],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Metropolitan Autonomous University",
    },
    ...(siteConfig.social.github
      ? { sameAs: [siteConfig.social.github] }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: locality || siteConfig.location,
      addressCountry: countryName === "Mexico" ? "MX" : countryName,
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
