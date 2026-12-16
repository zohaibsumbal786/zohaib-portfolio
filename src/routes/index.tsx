import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  SiteNav,
  SiteFooter,
  FloatingWhatsApp,
  useReveal,
} from "@/components/site-layout";
import { PORTFOLIO_CONFIG, FEATURED_PROJECTS, PROJECT_CATEGORIES } from "@/lib/portfolio-config";
import {
  Bot,
  Brain,
  Sparkles,
  BarChart3,
  Wifi,
  Code2,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Music2,
  MessageSquare,
  Receipt,
  Target,
  LayoutDashboard,
  Zap,
  Layers,
  Gauge,
  Shield,
  Eye,
  Car,
  Bird,
  ShieldAlert,
  PieChart,
  Mic,
  Music,
  Pill,
  FlaskConical,
  Globe,
  Lock,
  Activity,
  TrendingUp,
} from "lucide-react";

const WHATSAPP_HREF = PORTFOLIO_CONFIG.whatsapp + "?text=" + encodeURIComponent("Hi Zohaib! I'd like to discuss a project with you.");
const WHATSAPP_NUMBER = PORTFOLIO_CONFIG.phone;
const EMAIL = PORTFOLIO_CONFIG.email;
const GITHUB_URL = PORTFOLIO_CONFIG.github;
const LINKEDIN_URL = PORTFOLIO_CONFIG.linkedin;
const INSTAGRAM_URL = "https://www.instagram.com/vanguardai.1?stkn=cGJlbWtkOXYxNHNp&utm_source=qr";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61593997093529&mibextid=wwXIfr&rdid=cHudkUxn7TyrCXSD&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1HRgGtR4Cm%2F%3Fmibextid%3DwwXIfr";
const TIKTOK_URL = "https://www.tiktok.com/@zohaibsumbal786";

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M19.11 4.91A10.05 10.05 0 0 0 12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.74.46 3.44 1.32 4.94L2.1 22l5.34-1.4a9.86 9.86 0 0 0 4.6 1.17h.01c5.44 0 9.86-4.42 9.86-9.86 0-2.63-1.02-5.1-2.8-6.99zM12.05 20.1h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.17.83.85-3.09-.2-.32a8.18 8.18 0 0 1-1.26-4.34c0-4.52 3.68-8.2 8.2-8.2a8.16 8.16 0 0 1 5.8 2.4 8.14 8.14 0 0 1 2.4 5.8c0 4.52-3.68 8.2-8.2 8.2zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.38-.12-.55.12-.16.25-.62.8-.76.96-.14.16-.28.18-.52.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.28.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.16 1.73 2.64 4.19 3.71.59.25 1.04.4 1.4.51.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.28z" />
    </svg>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-card text-foreground transition-all hover:scale-110 hover:border-[#06B6D4] hover:text-[#06B6D4]"
    >
      {children}
    </a>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hire AI Engineer Pakistan | Data Scientist Muzaffargarh | Zohaib Sumbal" },
      {
        name: "description",
        content:
          "Professional AI Engineer & Data Scientist for hire in Pakistan. Specializing in AI agents, machine learning, computer vision, RAG systems & IoT. 30+ projects delivered. Based in Muzaffargarh, serving UAE, USA & worldwide. Contact: +92 306 1032323",
      },
      {
        name: "keywords",
        content: "Hire AI Engineer Pakistan, Data Scientist Pakistan, Machine Learning Expert, Agentic AI Developer, RAG Systems Expert, Computer Vision Engineer Pakistan, AI Consultant UAE, Hire Data Scientist Muzaffargarh, Zohaib Ahmed Khan Sumbal",
      },
      { name: "author", content: "Zohaib Ahmed Khan Sumbal" },
      { name: "geo.region", content: "PK-MUZ;US;AE;SA;QA;KW" },
      { name: "geo.placename", content: "Muzaffargarh, Pakistan; Remote Worldwide" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Zohaib Ahmed Khan Sumbal" },
      { property: "og:locale", content: "en_US" },
      { property: "article:author", content: "Zohaib Ahmed Khan Sumbal" },
    ],
    links: [
      { rel: "canonical", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en-US", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en-GB", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en-AE", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en-SA", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "en-PK", href: "https://zohaibsumbal.com/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://zohaibsumbal.com/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Zohaib Ahmed Khan Sumbal",
          "jobTitle": "Data Scientist & AI Engineer",
          "description": "Professional Data Scientist and AI Engineer specializing in agentic AI, machine learning, computer vision, IoT, and full-stack development.",
          "url": "https://zohaibsumbal.com",
          "sameAs": [
            "https://github.com/zohaibsumbal786",
            "https://www.linkedin.com/in/zohaib-ahmed-khan-sumbal",
            "https://www.instagram.com/vanguardai.1",
            "https://www.facebook.com/profile.php?id=61593997093529",
          ],
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Muzaffargarh",
            "addressRegion": "Punjab",
            "addressCountry": "Pakistan"
          },
          "email": "zohaibsumbal8@gmail.com",
          "telephone": "+923061032323",
          "knowsAbout": [
            "Artificial Intelligence",
            "Machine Learning",
            "Data Science",
            "Computer Vision",
            "Natural Language Processing",
            "Agentic AI",
            "RAG Systems",
            "IoT",
            "Full-Stack Development"
          ],
          "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "MNS University of Agriculture Multan",
            "description": "Bachelor of Science in Data Science"
          }
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://zohaibsumbal.com/"
            }
          ]
        }),
      },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="site-home min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}



/* Circuit background SVG */
function CircuitField() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1440 900"
    >
      <defs>
        <linearGradient id="cl1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#3FD3E8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6C5CE7" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="nd1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3FD3E8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3FD3E8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="url(#cl1)" strokeWidth="1" fill="none" opacity="0.45">
        <path d="M0 220 L340 220 L400 280 L720 280 L780 220 L1060 220 L1120 160 L1440 160" />
        <path d="M0 460 L200 460 L260 520 L580 520 L640 460 L940 460 L1000 520 L1440 520" />
        <path d="M0 700 L280 700 L340 640 L700 640 L760 700 L1140 700 L1200 760 L1440 760" />
        <path d="M220 0 L220 160 L280 220 L280 400 L340 460 L340 640" />
        <path d="M960 0 L960 100 L1020 160 L1020 360 L1080 420 L1080 600" />
      </g>
      {(
        [
          [340, 220],
          [720, 280],
          [1060, 220],
          [200, 460],
          [580, 520],
          [940, 460],
          [280, 700],
          [700, 640],
          [1140, 700],
          [220, 160],
          [1020, 360],
        ] as [number, number][]
      ).map(([x, y], i) => (
        <g
          key={i}
          style={{ animationDelay: `${(i % 6) * 0.5}s` }}
          className="node-dot"
        >
          <circle cx={x} cy={y} r="16" fill="url(#nd1)" />
          <circle cx={x} cy={y} r="2.5" fill="#3FD3E8" />
        </g>
      ))}
    </svg>
  );
}

/* Hero Section */
function Hero() {
  useReveal();
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[88svh] items-center overflow-hidden border-b border-border bg-background pt-20"
    >
      <TechField />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="max-w-4xl">
          <div className="reveal inline-flex items-center gap-2 sm:gap-2.5 border-l-2 border-[#3FD3E8] px-3 sm:px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[color:var(--cyan-glow)] mb-6 sm:mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--cyan-glow)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--cyan-glow)]" />
            </span>
            <span className="hidden sm:inline">DATA SCIENTIST · AI ENGINEER · PAKISTAN</span>
            <span className="sm:hidden">AI ENGINEER · PAKISTAN</span>
          </div>
          <h1 className="reveal font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-[5.25rem]">
            Zohaib Ahmed
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Khan Sumbal</span>
          </h1>
          <p className="reveal mt-4 sm:mt-5 text-lg sm:text-xl md:text-2xl font-semibold text-[color:var(--cyan-glow)]">
            Professional Data Scientist & AI Engineer for Hire
          </p>
          <p className="reveal mt-5 sm:mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl">
            Building production-ready AI systems for businesses worldwide — from intelligent agents and RAG applications to computer vision solutions and IoT systems. Based in Muzaffargarh, Pakistan, serving clients globally. 30+ projects delivered with expertise in machine learning, agentic AI, and custom AI development.
          </p>
          <div className="reveal mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 sm:px-7 py-3.5 min-h-[44px] text-sm sm:text-base font-semibold text-[#0a0e1a] shadow-[0_0_50px_-10px_rgba(63,211,232,0.7)] transition-all hover:scale-105"
            >
              Work With Me{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border bg-card px-6 sm:px-7 py-3.5 min-h-[44px] text-sm sm:text-base font-semibold text-foreground transition-all hover:border-[#3B82F6] hover:bg-muted"
            >
              View Projects <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        
        {/* Right side - Profile Picture - Also show on mobile */}
        <div className="reveal flex justify-center lg:justify-end mt-8 lg:mt-0">
          <div className="relative group">
            {/* Glowing background effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-[#3FD3E8] via-[#3B82F6] to-[#4B6EF5] rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition duration-500 animate-pulse"></div>
            {/* Profile image with background removed effect */}
            <div className="relative">
              <img 
                src="/profile-photo.png" 
                alt="Zohaib Ahmed Khan Sumbal - AI Expert"
                className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full object-cover shadow-2xl ring-4 ring-[#3FD3E8]/30 mix-blend-lighten dark:mix-blend-normal"
                style={{
                  filter: 'drop-shadow(0 25px 50px rgba(63, 211, 232, 0.5))',
                }}
              />
              {/* Active status badge */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 flex items-center gap-1.5 sm:gap-2 bg-background/90 backdrop-blur-sm rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 border border-[#25D366]/30 shadow-lg">
                <span className="relative flex h-2 w-2 sm:h-3 sm:w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 sm:h-3 sm:w-3 rounded-full bg-[#25D366]"></span>
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-foreground">Available for hire</span>
              </div>
            </div>
          </div>
        </div>
        </div>
        
        <div className="reveal mt-12 sm:mt-16 lg:mt-20 grid max-w-3xl grid-cols-2 gap-1 overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {PORTFOLIO_CONFIG.stats.map((s) => (
            <div
              key={s.label}
              className="bg-card px-4 py-4 sm:px-6 sm:py-6 text-center"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#06B6D4]">
                {s.n}
              </p>
              <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechField() {
  return (
    <div
      aria-hidden
      className="tech-field pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="tech-grid absolute inset-0" />
      <div className="tech-beam tech-beam-one" />
      <div className="tech-beam tech-beam-two" />
      <div className="tech-ring tech-ring-one" />
      <div className="tech-ring tech-ring-two" />
      {Array.from({ length: 14 }, (_, index) => (
        <span
          key={index}
          className="tech-node"
          style={{
            left: `${8 + ((index * 29) % 88)}%`,
            top: `${12 + ((index * 47) % 76)}%`,
            animationDelay: `${(index % 7) * 0.7}s`,
          }}
        />
      ))}
    </div>
  );
}

/* Trust Bar */
function TrustBar() {
  const items = [
    "Custom Software",
    "Product Engineering",
    "AI Automation",
    "Web Platforms",
    "Data & Analytics",
    "Computer Vision",
    "Machine Learning",
    "RAG & LLM Apps",
    "Business Intelligence",
    "IoT Systems",
    "Cloud APIs",
    "MVP Development",
  ];
  return (
    <div className="relative overflow-hidden border-y border-border bg-card py-5">
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="h-1 w-1 rounded-full bg-[color:var(--cyan-glow)] opacity-60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Services Data */
const SERVICES = [
  {
    icon: Bot,
    color: "from-[#3FD3E8] to-[#4B6EF5]",
    title: "AI Agents & Automation",
    tagline: "Autonomous teammates that close loops, not tickets.",
    body: "Custom AI agents that handle support, lead generation, sales conversations, and end-to-end workflows -- operating 24/7 without human intervention.",
    bullets: [
      "WhatsApp, web & email agents",
      "Tool-calling with guardrails",
      "Human-in-the-loop controls",
      "Full observability & analytics",
    ],
  },
  {
    icon: Brain,
    color: "from-[#4B6EF5] to-[#6C5CE7]",
    title: "Machine Learning Solutions",
    tagline: "Predictive systems built on your actual data.",
    body: "Production ML pipelines -- fraud detection, demand forecasting, classification -- trained on your data and deployed into your infrastructure with monitoring.",
    bullets: [
      "Fraud & anomaly detection",
      "Forecasting & demand modeling",
      "End-to-end MLOps pipelines",
      "Model monitoring & drift detection",
    ],
  },
  {
    icon: Sparkles,
    color: "from-[#6C5CE7] to-[#3FD3E8]",
    title: "Generative AI Integration",
    tagline: "Your company's knowledge, made conversational.",
    body: "RAG systems, GPT-powered tools, document intelligence, and domain-tuned AI assistants that work on your private data with full security.",
    bullets: [
      "Retrieval-augmented generation",
      "Domain-tuned LLM assistants",
      "Document & PDF intelligence",
      "Private, secure deployments",
    ],
  },
  {
    icon: BarChart3,
    color: "from-[#3FD3E8] to-[#6C5CE7]",
    title: "Data Science & Analytics",
    tagline: "From raw data to decisions that move the needle.",
    body: "Power BI and Tableau dashboards, custom KPI engineering, and data pipelines that turn scattered data into a single source of truth.",
    bullets: [
      "Power BI & Tableau dashboards",
      "Data warehousing & ETL pipelines",
      "Cohort & funnel analysis",
      "Custom KPI & metric systems",
    ],
  },
  {
    icon: Wifi,
    color: "from-[#4B6EF5] to-[#3FD3E8]",
    title: "IoT Systems & Embedded AI",
    tagline: "Smart hardware that thinks in the field.",
    body: "End-to-end IoT solutions -- ESP32 firmware, sensor integration, MQTT pipelines, cloud dashboards, and edge AI inference for monitoring and automation.",
    bullets: [
      "ESP32/Arduino firmware & FreeRTOS",
      "MQTT broker & cloud pipelines",
      "Real-time monitoring dashboards",
      "Edge AI & embedded inference",
    ],
  },
  {
    icon: Code2,
    color: "from-[#6C5CE7] to-[#4B6EF5]",
    title: "Web & Full-Stack Development",
    tagline: "Scalable, polished applications built to last.",
    body: "Modern web apps, admin dashboards, internal tools, and AI-powered SaaS products -- built with React, TanStack, and production-grade backend systems.",
    bullets: [
      "React, Next.js & TanStack Start",
      "Node.js, REST & GraphQL APIs",
      "Auth, billing & integrations",
      "Performance & SEO optimized",
    ],
  },
];

/* Services Section */
function Services() {
  useReveal();
  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-background py-16 sm:py-24 lg:py-28 xl:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(63,211,232,0.07),transparent)]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">What I do</span>
          <h2 className="mt-3 sm:mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Everything you need to ship intelligent software.
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-muted-foreground px-4">
            Six deep capabilities. Every engagement ends in production code -- not a presentation.
          </p>
        </div>
        <div className="mt-10 sm:mt-12 lg:mt-16 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="reveal card-3d group relative overflow-hidden rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1.5"
              style={{ transitionDelay: `${(i % 3) * 50}ms` }}
            >
              <div
                aria-hidden
                className={`pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-40 bg-gradient-to-br ${s.color}`}
              />
              <div className="relative">
                <div
                  className={`inline-flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} p-2.5 sm:p-3 shadow-lg`}
                >
                  <s.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="mt-5 sm:mt-6 font-display text-lg sm:text-xl font-bold">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-gradient">
                  {s.tagline}
                </p>
                <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
                <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5">
                  {s.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-foreground"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#06B6D4]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="reveal card-3d mt-8 sm:mt-12 overflow-hidden rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <div>
            <p className="font-display text-lg sm:text-xl font-bold">
              Have a custom project in mind?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              I take on complex builds that don't fit a template. Tell me what
              you're building.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-brand px-5 sm:px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0a0e1a] transition-all hover:scale-105"
          >
            Explore all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* About Section */
const PILLARS = [
  {
    icon: Zap,
    title: "Agentic-First Engineering",
    body: "I design with autonomy at the core -- agents and automation built in from the start, not bolted on later.",
  },
  {
    icon: Layers,
    title: "Full-Stack Ownership",
    body: "From sensor to dashboard, ML pipeline to production API -- I own the entire build with no handoff gaps.",
  },
  {
    icon: Gauge,
    title: "Outcome-Driven Delivery",
    body: "Every project defines success metrics upfront. I ship against real business outcomes, not just feature lists.",
  },
  {
    icon: Shield,
    title: "Security & Reliability",
    body: "Proper auth, data handling, error boundaries, and monitoring -- built for real environments, not just demos.",
  },
  {
    icon: Globe,
    title: "Remote-Native Work",
    body: "Async-first, globally connected. Fast communication -- you always talk to the engineer who built it.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    body: "I ship, monitor, and iterate. Post-launch support and model retraining are part of my standard process.",
  },
];

function About() {
  useReveal();
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-background py-16 sm:py-24 lg:py-28 xl:py-36"
    >
      <div
        aria-hidden
        className="circuit-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow">About Me</span>
          <h2 className="mt-3 sm:mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Building production-grade AI systems.
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground px-2">
            I combine deep expertise in AI agents, computer vision, IoT, and
            full-stack development with a startup's speed and a craftsman's
            attention to detail. I don't do proof-of-concepts -- I build and
            ship software that runs inside real businesses.
          </p>
          <Link
            to="/about"
            className="mt-5 sm:mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 sm:px-6 py-2.5 sm:py-3 min-h-[44px] text-sm font-semibold text-foreground transition-all hover:border-[#3B82F6] hover:bg-muted"
          >
            Learn more about me <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 sm:mt-12 lg:mt-16 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.title}
              className="reveal card-3d rounded-2xl p-5 sm:p-7 transition-all hover:-translate-y-1"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-brand mb-4 sm:mb-5">
                <p.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#0a0e1a]" />
              </div>
              <h3 className="font-display text-base sm:text-lg font-bold">{p.title}</h3>
              <p className="mt-2 sm:mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Portfolio Preview */
const WORK_PREVIEW = [
  {
    icon: MessageSquare,
    tag: "AI Agent",
    title: "AI WhatsApp Business Assistant",
    body: "Multilingual agent qualifying leads, booking appointments, answering queries 24/7 with CRM integration and human handoff.",
    tech: ["LangChain", "OpenAI", "Twilio", "Node.js"],
  },
  {
    icon: Eye,
    tag: "Computer Vision",
    title: "AI Virtual Try-On System",
    body: "Deep learning system digitally fitting garments onto human body images using GANs and computer vision.",
    tech: ["PyTorch", "OpenCV", "GANs", "MediaPipe"],
  },
  {
    icon: ShieldAlert,
    tag: "Machine Learning",
    title: "Fraud Detection System",
    body: "Real-time ML pipeline identifying suspicious transaction patterns with explainable model outputs.",
    tech: ["XGBoost", "scikit-learn", "SHAP", "Python"],
  },
  {
    icon: FlaskConical,
    tag: "Embedded AI",
    title: "IoT Glucose Monitoring Kiosk",
    body: "Biometric health kiosk with FreeRTOS firmware achieving 87% Clarke Zone A+B accuracy at USD 38 prototype cost.",
    tech: ["ESP32-S3", "FreeRTOS", "MAX30102", "Embedded ML"],
  },
  {
    icon: Receipt,
    tag: "Operations",
    title: "Invoice & Inventory System",
    body: "End-to-end web platform automating invoicing, multi-location inventory tracking, and real-time financial reporting.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind"],
  },
  {
    icon: Car,
    tag: "Object Detection",
    title: "Car Violation Detection System",
    body: "Real-time traffic surveillance system detecting number plates and headlight violations using YOLO and OCR.",
    tech: ["YOLOv8", "OpenCV", "OCR", "Python"],
  },
];

function Portfolio() {
  useReveal();
  return (
    <section
      id="work"
      className="relative scroll-mt-20 bg-background py-16 sm:py-24 lg:py-28 xl:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(63,211,232,0.06),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col items-start justify-between gap-4 sm:gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">My work</span>
            <h2 className="mt-3 sm:mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              30+ projects. Every one production-ready.
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-muted-foreground">
              A snapshot of what I've built -- from AI agents to full-stack
              systems. Full portfolio on the next page.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="shrink-0 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 sm:px-5 py-2.5 min-h-[44px] text-sm font-semibold text-foreground transition-all hover:border-[#3B82F6] hover:bg-muted"
          >
            View all 30+ projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 sm:mt-10 lg:mt-12 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WORK_PREVIEW.map((w, i) => (
            <article
              key={w.title}
              className="reveal card-3d group relative overflow-hidden rounded-2xl p-5 sm:p-7 transition-all duration-500 hover:-translate-y-1.5"
              style={{ transitionDelay: `${(i % 3) * 50}ms` }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-25"
                style={{ background: "var(--gradient-brand)" }}
              />
              <div className="flex items-start justify-between">
                <div className="grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-xl bg-gradient-brand shadow-md">
                  <w.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#0a0e1a]" />
                </div>
                <span className="rounded-full border border-border px-2.5 sm:px-3 py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-muted-foreground">
                  {w.tag}
                </span>
              </div>
              <h3 className="mt-5 sm:mt-6 font-display text-base sm:text-lg font-bold leading-snug">
                {w.title}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {w.body}
              </p>
              <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5">
                {w.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-border bg-card px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="reveal mt-8 sm:mt-10 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 sm:px-7 py-3.5 min-h-[44px] text-sm font-bold text-[#0a0e1a] shadow-[0_0_40px_-10px_rgba(63,211,232,0.5)] transition-all hover:scale-105"
          >
            See all 30+ projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Contact Section */
function Contact() {
  useReveal();
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name) next.name = "Your name is required.";
    if (!email) next.email = "Your email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email.";
    if (!message) next.message = "Tell us about your project.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      const company = String(fd.get("company") || "").trim();
      const projectType = String(fd.get("projectType") || "").trim();
      const subject = `Project inquiry from ${name}`;
      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Service: ${projectType || "Not provided"}`,
        "",
        message,
      ].join("\n");
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitted(true);
      formRef.current?.reset();
    }
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-card px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-all focus:border-[#06B6D4]/50 focus:bg-card focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/20";

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-background py-16 sm:py-24 lg:py-28 xl:py-36"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">Get in touch</span>
          <h2 className="mt-3 sm:mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            Let's talk about your project.
          </h2>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg text-muted-foreground px-2">
            Describe what you're building. I'll respond with a focused plan
            within one business day.
          </p>
        </div>
        <div className="mt-10 sm:mt-12 lg:mt-14 grid gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-[1.5fr_1fr]">
          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            className="reveal rounded-2xl border border-border bg-card p-6 sm:p-8 lg:p-10"
            aria-label="Project inquiry form"
          >
            {submitted && (
              <div className="mb-6 sm:mb-7 flex items-start gap-2.5 sm:gap-3 rounded-xl border border-[color:var(--cyan-glow)]/30 bg-[color:var(--cyan-glow)]/[0.08] px-4 sm:px-5 py-3.5 sm:py-4">
                <Check className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[color:var(--cyan-glow)]" />
                <p className="text-xs sm:text-sm text-foreground">
                  Thanks! I'll review your project and respond within 24 hours with a detailed plan.
                </p>
              </div>
            )}
            <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
              <CField label="Full Name *" id="name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className={inputCls}
                  placeholder="Your full name"
                />
              </CField>
              <CField label="Email Address *" id="email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputCls}
                  placeholder="you@company.com"
                />
              </CField>
              <CField label="Company" id="company">
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className={inputCls}
                  placeholder="Optional"
                />
              </CField>
              <CField label="Service Needed" id="projectType">
                <select
                  id="projectType"
                  name="projectType"
                  defaultValue=""
                  className={inputCls}
                >
                  <option value="" disabled>
                    Select a service...
                  </option>
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other">Something custom</option>
                </select>
              </CField>
            </div>
            <div className="mt-4 sm:mt-5">
              <CField
                label="Project Details *"
                id="message"
                error={errors.message}
              >
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className={inputCls}
                  placeholder="Describe your project or challenge -- the more detail, the better my first response."
                />
              </CField>
            </div>
            <div className="mt-6 sm:mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 sm:px-7 py-3.5 min-h-[44px] text-sm font-bold text-[#0a0e1a] shadow-[0_0_40px_-8px_rgba(63,211,232,0.5)] transition-all hover:scale-105"
              >
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-muted-foreground text-center sm:text-left">
                I reply within 1 business day. No spam.
              </p>
            </div>
          </form>
          <aside className="reveal flex flex-col gap-4 sm:gap-5">
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">
              <h3 className="font-display text-base sm:text-lg font-bold mb-4 sm:mb-5">
                Direct Contact
              </h3>
              <ul className="space-y-3.5 sm:space-y-4">
                <li className="flex items-center gap-3 sm:gap-3.5">
                  <div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-lg bg-gradient-brand">
                    <Mail className="h-4 w-4 text-[#0a0e1a]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-xs sm:text-sm font-medium hover:text-[color:var(--cyan-glow)] transition-colors truncate block"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 sm:gap-3.5">
                  <div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-lg bg-[#25D366]/20">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      WhatsApp
                    </p>
                    <a
                      href={WHATSAPP_HREF}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs sm:text-sm font-medium hover:text-[color:var(--cyan-glow)] transition-colors"
                    >
                      {WHATSAPP_NUMBER}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 sm:gap-3.5">
                  <div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-lg bg-card">
                    <Phone className="h-4 w-4 text-[#06B6D4]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      Phone
                    </p>
                    <a
                      href="tel:+923156977277"
                      className="text-xs sm:text-sm font-medium hover:text-[color:var(--cyan-glow)] transition-colors"
                    >
                      {WHATSAPP_NUMBER}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3 sm:gap-3.5">
                  <div className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-lg bg-card">
                    <MapPin className="h-4 w-4 text-[#06B6D4]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                      Location
                    </p>
                    <p className="text-sm font-medium">
                      Remote-first -- Available Globally
                    </p>
                  </div>
                </li>
              </ul>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 py-3.5 text-sm font-bold text-[#25D366] transition-all hover:bg-[#25D366]/15"
              >
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp Now
              </a>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <h3 className="font-display text-base font-bold mb-4">
                Connect With Me
              </h3>
              <div className="flex gap-3">
                <Social href={GITHUB_URL} label="GitHub">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </Social>
                <Social href={LINKEDIN_URL} label="LinkedIn">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </Social>
                <Social href={WHATSAPP_HREF} label="WhatsApp">
                  <WhatsAppIcon className="h-4 w-4" />
                </Social>
              </div>
            </div>
            <div className="rounded-2xl border border-[color:var(--cyan-glow)]/15 bg-[color:var(--cyan-glow)]/[0.04] p-7">
              <Activity className="h-6 w-6 text-[color:var(--cyan-glow)] mb-3" />
              <p className="font-semibold">Typical response time</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                I respond within{" "}
                <span className="font-semibold text-foreground">
                  24 hours on business days.
                </span>{" "}
                WhatsApp is fastest for urgent matters.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function CField({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400">
          Warning: {error}
        </p>
      )}
    </div>
  );
}

