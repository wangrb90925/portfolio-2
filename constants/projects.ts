import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "johns-jewelry",
    title: "John's Jewelry",
    description:
      "Shopify store for a fine jewelry brand — engagement rings, collection pages, and a product page with gold, size, and karat options.",
    longDescription:
      "I designed and built the Shopify storefront for John's Jewelry. The homepage, product grids, collection blocks, and product page are meant to feel quiet and high-end, with a clear path from browse to checkout on desktop and mobile.",
    category: "e-commerce",
    featured: true,
    technologies: [
      "Shopify",
      "Shopify Liquid",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    challenge:
      "The brand needed a store that felt as refined as the rings, without a crowded catalog or a confusing product page.",
    solution:
      "Customized the Shopify theme around lifestyle photography, clear collection navigation, and a product page with gold color, ring size, and karat options — plus a simple add-to-cart and buy-now flow.",
    results: [
      "Homepage and collections that keep the jewelry front and center",
      "Product page with color, size, and karat options",
      "Shopping flow that works on desktop and mobile",
      "A storefront that feels premium without extra chrome",
    ],
    image: "/projects/johns-jewelry/1.png",
    images: [
      "/projects/johns-jewelry/1.png",
      "/projects/johns-jewelry/2.png",
      "/projects/johns-jewelry/3.png",
      "/projects/johns-jewelry/4.png",
    ],
  },
  {
    slug: "truoba",
    title: "Truoba",
    description:
      "Shopify site for modern house plans — ready-made collections, custom design, and a sticky menu that stays with you as you browse.",
    longDescription:
      "I built the Shopify storefront for Truoba, a hub for architects and home designers. Visitors can look through house plans, request a custom home, and read FAQs without losing their place — the navigation stays put while they move between pages.",
    category: "e-commerce",
    featured: true,
    technologies: [
      "Shopify",
      "Shopify Liquid",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    challenge:
      "Truoba needed a store that felt like a design studio, not a generic catalog — plans, custom work, and support in one place, easy to move through.",
    solution:
      "Set up a Shopify theme around large architectural photography, featured plan grids, gallery and FAQ sections, and a sticky header so browsing house plans and custom-home pages stays uninterrupted.",
    results: [
      "Clear paths for ready-made plans and custom design",
      "Sticky navigation across the store",
      "Plan cards with size, beds, and baths up front",
      "FAQ, gallery, and contact built into the same flow",
    ],
    image: "/projects/truoba/1.png",
    images: [
      "/projects/truoba/1.png",
      "/projects/truoba/2.png",
      "/projects/truoba/3.png",
      "/projects/truoba/4.png",
      "/projects/truoba/5.png",
    ],
  },
  {
    slug: "pushten",
    title: "PushTen",
    description:
      "SaaS template marketplace for Next.js and AI app starters — browse landing pages and web apps, buy singles or the full vault, and get them delivered after checkout.",
    longDescription:
      "I built PushTen, a developer-focused marketplace for production-ready Next.js templates. Users can filter the gallery, buy individual templates or the full vault, and check out through Stripe — with auth, digital delivery, and AI-powered recommendations behind the scenes.",
    category: "saas",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Prisma",
      "Stripe",
      "OpenAI",
      "Docker",
      "Vercel",
    ],
    challenge:
      "Builders needed a place to find polished Next.js starters without starting from scratch — and a checkout flow that handles singles, bundles, and instant delivery.",
    solution:
      "Built the marketplace in Next.js with a filterable template gallery, Stripe payments, Supabase auth, PostgreSQL via Prisma, and automated digital delivery after purchase. Added OpenAI-powered recommendations to surface relevant templates.",
    results: [
      "Gallery with landing page and web app filters",
      "Single-template and vault purchase flows",
      "Auth, payments, and digital product delivery",
      "AI recommendations to help users find the right starter",
    ],
    image: "/projects/pushten/1.png",
    images: [
      "/projects/pushten/1.png",
      "/projects/pushten/2.png",
      "/projects/pushten/3.png",
    ],
  },
  {
    slug: "local-news",
    title: "Local News Platform",
    description:
      "Community news site that pulls local stories, events, and source articles into one place — with a CMS, SEO, and AI to keep the newsroom moving.",
    longDescription:
      "I built a local news platform for community stories, articles, and events. Readers get a featured story, latest news, and upcoming events on a mobile-first layout. Editors get CMS workflows, SEO, analytics, and AI plus n8n automation so content can be processed and distributed without extra busywork.",
    category: "web-app",
    featured: true,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Supabase",
      "Redis",
      "FastAPI",
      "OpenAI",
      "n8n",
      "AWS",
      "Docker",
      "Vercel",
    ],
    challenge:
      "A local newsroom needed one site for stories, events, and partner articles — and a way to publish, optimize, and distribute that content without doing everything by hand.",
    solution:
      "Built the front end in Next.js with category navigation, featured and latest-news layouts, and event listings. Behind it: Express and FastAPI services, PostgreSQL and Redis on Supabase and AWS, plus OpenAI and n8n pipelines for processing and distribution. Added CMS workflows, SEO, and analytics so editors can see what is landing.",
    results: [
      "Featured stories, latest news, and upcoming events in one feed",
      "CMS, SEO, and analytics for the editorial team",
      "AI and n8n workflows for processing and distribution",
      "Responsive, mobile-first reading experience",
    ],
    image: "/projects/local-news/1.png",
    images: [
      "/projects/local-news/1.png",
      "/projects/local-news/2.png",
    ],
  },
  {
    slug: "olivia-helsinki",
    title: "Olivia Helsinki",
    description:
      "Shopify store for a Finnish luxury fashion boutique — quiet layout, custom banners, and a shopping flow that stays elegant on every screen.",
    longDescription:
      "I built the Shopify storefront for Olivia Helsinki, a luxury women's fashion boutique. The theme is customized around a minimal look: hero photography, collection grids, lifestyle galleries, and sale messaging that still feels like the brand. I added the apps they needed, set up SEO, and kept product management simple so the catalog can grow without losing the boutique feel.",
    category: "e-commerce",
    featured: true,
    technologies: [
      "Shopify",
      "Shopify Liquid",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
    challenge:
      "The boutique needed an online store that felt as considered as the clothes — not a generic theme with crowded grids and loud promo bars.",
    solution:
      "Installed and customized a premium Shopify theme: exclusive banners, Finnish navigation, collection sections, and a lifestyle gallery. Integrated essential apps, tightened SEO, and made merchandising easy to update so the store stays scalable.",
    results: [
      "A storefront that matches the boutique's quiet, luxury identity",
      "Custom banners, collections, and lifestyle photography",
      "Responsive shopping on desktop and mobile",
      "SEO and product management set up to grow with the catalog",
    ],
    image: "/projects/olivia-helsinki/1.png",
    images: [
      "/projects/olivia-helsinki/1.png",
      "/projects/olivia-helsinki/2.png",
    ],
  },
  {
    slug: "fashion-photography",
    title: "Fashion Photography Studio",
    description:
      "WordPress site for an L.A. photostudio — portfolio galleries, package pricing, and a blog for studio news.",
    longDescription:
      "I built the WordPress site for a fashion photography studio in Los Angeles, using the Divi theme. The homepage leads into headshot and portfolio packages, a portrait gallery, and a clear path to the full work. Pricing tables make the packages easy to compare, and a blog keeps clients up to date on the studio.",
    category: "web-app",
    featured: true,
    technologies: [
      "WordPress",
      "Divi",
      "PHP",
      "JavaScript",
      "CSS3",
      "HTML5",
    ],
    challenge:
      "The studio needed a site that put the photographs first, while still making packages, prices, and booking info easy to find.",
    solution:
      "Customized Divi around a quiet layout: hero photography, service packages, galleries, and price tables. Added a blog for studio news so the site can keep publishing without a rebuild.",
    results: [
      "Portfolio galleries that let the portraits lead",
      "Clear packages for headshots and fashion work",
      "Price tables clients can compare on their own",
      "A blog for news and studio updates",
    ],
    image: "/projects/fashion-photography/1.png",
    images: [
      "/projects/fashion-photography/1.png",
      "/projects/fashion-photography/2.png",
    ],
  },
  {
    slug: "good-brands",
    title: "Good Brands AG",
    description:
      "Multilingual WordPress site for a DACH venture firm — custom post types for companies, news, and investor pages.",
    longDescription:
      "I built the WordPress site for Good Brands AG, the portfolio manager of Judith Williams (known from Die Höhle der Löwen). The site is German and English, with custom post types so the team can manage companies, news, and investor content without touching the layout. Pitch-deck, investment focus, and company facts sit in a clean corporate structure.",
    category: "web-app",
    featured: true,
    technologies: [
      "WordPress",
      "PHP",
      "JavaScript",
      "CSS3",
      "HTML5",
    ],
    challenge:
      "A venture firm needed a bilingual site that could grow with new portfolio companies and news, without rebuilding pages every time.",
    solution:
      "Set up a multilingual WordPress build with custom post types for companies and news, plus structured pages for investment focus, how they work, and key facts. Editors can update content in German and English from the same CMS.",
    results: [
      "German and English from the same WordPress install",
      "Custom post types for companies, news, and related content",
      "Clear paths for pitch decks, investor relations, and contact",
      "A corporate site the team can keep current themselves",
    ],
    image: "/projects/good-brands/1.png",
    images: [
      "/projects/good-brands/1.png",
      "/projects/good-brands/2.png",
      "/projects/good-brands/3.png",
      "/projects/good-brands/4.png",
      "/projects/good-brands/5.png",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: undefined, next: undefined };

  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}

export const categoryLabels: Record<Project["category"], string> = {
  "web-app": "Web Application",
  "e-commerce": "E-Commerce",
  saas: "SaaS Platform",
  "design-system": "Design System",
  mobile: "Mobile",
};

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "web-app", label: "Web App" },
  { id: "saas", label: "SaaS" },
  { id: "e-commerce", label: "E-Commerce" },
] as const;
