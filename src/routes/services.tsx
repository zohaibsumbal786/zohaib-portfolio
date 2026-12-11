import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useReveal,
  PageHero,
  SiteNav,
  SiteFooter,
  FloatingWhatsApp,
  WHATSAPP_HREF,
} from "@/components/site-layout";
import {
  Bot,
  Brain,
  Sparkles,
  BarChart3,
  Wifi,
  Code2,
  Check,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Users,
  MessageSquare,
  Activity,
  Database,
  Globe,
  Lock,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "AI Engineering Services | Machine Learning, Computer Vision, IoT | Pakistan" },
      {
        name: "description",
        content: "Professional AI engineering and data science services for businesses worldwide: AI agents & automation, machine learning solutions, computer vision, RAG systems, IoT development, and full-stack applications. Serving Pakistan, USA, UAE, Saudi Arabia. Get a quote today.",
      },
      {
        name: "keywords",
        content: "AI services Pakistan, machine learning consulting, AI agent development services, computer vision services, RAG system development, IoT solutions, data science consulting Pakistan, AI development services UAE, hire AI engineer",
      },
      { name: "author", content: "Zohaib Ahmed Khan Sumbal" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { property: "og:title", content: "AI Engineering Services | Zohaib Sumbal" },
      { property: "og:description", content: "Professional AI & ML services: agents, computer vision, RAG, IoT, and full-stack development for global clients." },
      { property: "og:image", content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AI Engineering Services | Zohaib Sumbal" },
      { name: "twitter:description", content: "AI agents, ML solutions, computer vision, RAG systems, and IoT development services." },
      { name: "twitter:image", content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en-US", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en-GB", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en-AE", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en-SA", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "en-PK", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
      { rel: "alternate", hrefLang: "x-default", href: "https://zohaib-portfolio-7gi.pages.dev/services" },
    ],
    scripts: [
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
              "item": "https://zohaib-portfolio-7gi.pages.dev/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://zohaib-portfolio-7gi.pages.dev/services"
            }
          ]
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "AI & Data Science Services",
          "itemListElement": [
            {
              "@type": "Service",
              "position": 1,
              "name": "AI Agents & Automation",
              "description": "Custom AI agents that handle support, lead generation, sales conversations, and end-to-end workflows operating 24/7 without human intervention.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "AI Agent Development"
            },
            {
              "@type": "Service",
              "position": 2,
              "name": "Machine Learning Solutions",
              "description": "Production ML pipelines for fraud detection, demand forecasting, classification, trained on your data and deployed with monitoring.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "Machine Learning Consulting"
            },
            {
              "@type": "Service",
              "position": 3,
              "name": "Generative AI Integration",
              "description": "RAG systems, GPT-powered tools, document intelligence, and domain-tuned AI assistants on your private data with full security.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "RAG System Development"
            },
            {
              "@type": "Service",
              "position": 4,
              "name": "Data Science & Analytics",
              "description": "Power BI and Tableau dashboards, custom KPI engineering, and data pipelines turning scattered data into a single source of truth.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "Data Science Consulting"
            },
            {
              "@type": "Service",
              "position": 5,
              "name": "IoT Systems & Embedded AI",
              "description": "End-to-end IoT solutions with ESP32 firmware, sensor integration, MQTT pipelines, cloud dashboards, and edge AI inference.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "IoT Development"
            },
            {
              "@type": "Service",
              "position": 6,
              "name": "Web & Full-Stack Development",
              "description": "Modern web apps, admin dashboards, internal tools, and AI-powered SaaS products built with React, TanStack, and production-grade backends.",
              "provider": {
                "@type": "Person",
                "name": "Zohaib Ahmed Khan Sumbal"
              },
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "serviceType": "Full Stack Development"
            }
          ]
        }),
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: Bot,
    color: "from-[#3FD3E8] to-[#4B6EF5]",
    bg: "from-[#3FD3E8]/[0.06] to-[#4B6EF5]/[0.06]",
    title: "AI Agents & Automation",
    tagline: "Autonomous teammates that close loops, not tickets.",
    body: "I engineer AI agents that operate independently across channels — qualifying leads, handling support, booking appointments, processing workflows. These are not chatbots; they're full autonomous systems with tool access, memory, and business logic.",
    bullets: [
      "Multi-channel: web, WhatsApp, email, Slack",
      "Tool-calling agents with real API access",
      "Long-term memory and context management",
      "Human-in-the-loop handoff controls",
      "Complete observability & analytics dashboards",
      "Production monitoring and alerting",
    ],
    useCases: [
      "Customer support agents that resolve 80%+ of tickets",
      "Lead qualification bots that run 24/7",
      "Invoice processing agents that touch zero humans",
      "Meeting scheduling systems across time zones",
    ],
  },
  {
    icon: Brain,
    color: "from-[#4B6EF5] to-[#6C5CE7]",
    bg: "from-[#4B6EF5]/[0.06] to-[#6C5CE7]/[0.06]",
    title: "Machine Learning Solutions",
    tagline: "Predictive systems built on your actual data.",
    body: "I build production ML systems — from fraud detection and demand forecasting to classification and recommendation engines. Every model is trained on your data, validated against real metrics, and deployed into your infrastructure with monitoring.",
    bullets: [
      "Fraud & anomaly detection pipelines",
      "Demand forecasting & inventory optimization",
      "Classification, ranking & recommendation",
      "End-to-end MLOps with CI/CD pipelines",
      "Model monitoring, drift detection, retraining",
      "Explainability with SHAP & LIME",
    ],
    useCases: [
      "Fintech fraud detection with 99%+ precision",
      "Retail inventory demand forecasting",
      "Medical diagnosis assistance systems",
      "Customer churn prediction engines",
    ],
  },
  {
    icon: Sparkles,
    color: "from-[#6C5CE7] to-[#3FD3E8]",
    bg: "from-[#6C5CE7]/[0.06] to-[#3FD3E8]/[0.06]",
    title: "Generative AI Integration",
    tagline: "Your company's knowledge, made conversational.",
    body: "I integrate GPT-4, Claude, and open-source LLMs into your products using RAG, fine-tuning, and agent frameworks. Your data stays private — I build it on your infrastructure with proper access control.",
    bullets: [
      "Retrieval-augmented generation (RAG)",
      "Domain-specific fine-tuned assistants",
      "Document, PDF & knowledge base intelligence",
      "Secure private deployments (on-prem or VPC)",
      "Multi-modal: text, image, audio",
      "Structured output generation & extraction",
    ],
    useCases: [
      "Company knowledge base Q&A systems",
      "Legal document review assistants",
      "Customer-facing AI product chat",
      "Code generation & review tools",
    ],
  },
  {
    icon: BarChart3,
    color: "from-[#3FD3E8] to-[#6C5CE7]",
    bg: "from-[#3FD3E8]/[0.06] to-[#6C5CE7]/[0.06]",
    title: "Data Science & Analytics",
    tagline: "From raw data to decisions that actually stick.",
    body: "I turn scattered business data into Power BI and Tableau dashboards, predictive models, and automated reports — wired into the tools you already use, with drill-downs built for how decisions actually get made.",
    bullets: [
      "Power BI & Tableau dashboard design",
      "Data warehousing & ETL pipelines",
      "Feature engineering & statistical analysis",
      "Cohort, funnel & retention analysis",
      "Custom KPI design & metric systems",
      "Automated reporting infrastructure",
    ],
    useCases: [
      "Executive performance dashboards",
      "Multi-location retail analytics",
      "SaaS product analytics platforms",
      "Real-time operational monitoring",
    ],
  },
  {
    icon: Wifi,
    color: "from-[#4B6EF5] to-[#3FD3E8]",
    bg: "from-[#4B6EF5]/[0.06] to-[#3FD3E8]/[0.06]",
    title: "IoT Systems & Embedded AI",
    tagline: "Hardware that thinks, monitors, and acts in the field.",
    body: "I design and build complete IoT systems — from ESP32 firmware and sensor integration to cloud dashboards and edge AI inference. From pet monitors to industrial sensors, I own the full hardware-to-cloud stack.",
    bullets: [
      "ESP32-S3, Arduino firmware with FreeRTOS",
      "MQTT broker & cloud data pipelines",
      "Real-time sensor dashboards",
      "Edge AI / embedded ML inference",
      "Computer vision on embedded hardware",
      "Environmental & biometric monitoring",
    ],
    useCases: [
      "Agricultural monitoring and automation",
      "Smart building environmental systems",
      "Remote equipment health monitoring",
      "Wearable health & biometric devices",
    ],
  },
  {
    icon: Code2,
    color: "from-[#6C5CE7] to-[#4B6EF5]",
    bg: "from-[#6C5CE7]/[0.06] to-[#4B6EF5]/[0.06]",
    title: "Web & Full-Stack Development",
    tagline: "Scalable, polished applications built to last.",
    body: "Modern web apps, internal tools, admin dashboards, and AI-powered SaaS products — built with React, TanStack, and production-grade backend systems. Accessibility, performance, and security are not afterthoughts.",
    bullets: [
      "React, Next.js & TanStack Start",
      "Node.js, REST & GraphQL APIs",
      "PostgreSQL, Redis & cloud databases",
      "Authentication, billing & third-party integrations",
      "Performance optimization & Core Web Vitals",
      "Accessible, responsive UI design",
    ],
    useCases: [
      "SaaS product front-ends & dashboards",
      "Internal operations management tools",
      "AI-powered web applications",
      "Business automation portals",
    ],
  },
];

function ServicesPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <PageHero
          eyebrow="My Services"
          title="One technical partner."
          titleGradient="Every layer of your product."
          subtitle="From product strategy and UX to APIs, AI systems, dashboards, and deployment — I build software that solves real problems, with you on every call."
        >
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 text-sm font-bold text-[#0a0e1a] transition-all hover:scale-105"
            >
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-[#06B6D4] hover:text-[#06B6D4]"
            >
              WhatsApp Me
            </a>
          </div>
        </PageHero>

        {/* Service cards */}
        <section className="relative py-12 sm:py-16 lg:py-20 xl:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
            {SERVICES.map((s, i) => (
              <article
                key={s.title}
                className={`reveal group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-gradient-to-br ${s.bg} p-6 sm:p-8 lg:p-10 transition-all hover:border-[#3B82F6]/50`}
                style={{ transitionDelay: `${(i % 2) * 60}ms` }}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -right-20 sm:-right-24 -top-20 sm:-top-24 h-48 w-48 sm:h-64 sm:w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-25 bg-gradient-to-br ${s.color}`}
                />
                <div className="grid gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-[1fr_1fr]">
                  <div>
                    <div
                      className={`inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} shadow-lg mb-4 sm:mb-5`}
                    >
                      <s.icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold">
                      {s.title}
                    </h2>
                    <p className="mt-2 text-sm sm:text-base font-semibold text-gradient">
                      {s.tagline}
                    </p>
                    <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-foreground">
                      {s.body}
                    </p>
                    <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-y-2 sm:gap-y-2.5 gap-x-3 sm:gap-x-4">
                      {s.bullets.map((b) => (
                        <div
                          key={b}
                          className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[color:var(--cyan-glow)]" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-muted-foreground/70 mb-3 sm:mb-4">
                      Use Cases
                    </p>
                    <div className="space-y-2.5 sm:space-y-3">
                      {s.useCases.map((uc) => (
                        <div
                          key={uc}
                          className="flex items-start gap-2.5 sm:gap-3 rounded-xl border border-border bg-card px-3 sm:px-4 py-3 sm:py-3.5"
                        >
                          <Zap className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#06B6D4]" />
                          <p className="text-xs sm:text-sm text-muted-foreground">{uc}</p>
                        </div>
                      ))}
                    </div>
                    <Link
                      to="/contact"
                      className={`mt-5 sm:mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r ${s.color} px-4 sm:px-5 py-2.5 min-h-[44px] text-sm font-bold text-white shadow-md transition-all hover:scale-105`}
                    >
                      Inquire about {s.title.split(" ")[0]}{" "}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="relative py-12 sm:py-16 lg:py-20 xl:py-28 overflow-hidden">
          <div aria-hidden className="circuit-bg absolute inset-0 opacity-20" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="reveal text-center max-w-2xl mx-auto mb-10 sm:mb-12 lg:mb-14">
              <span className="eyebrow">Why work with me</span>
              <h2 className="mt-3 sm:mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-bold">
                I don't just advise. I build and ship.
              </h2>
            </div>
            <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Clock,
                  title: "Fast Turnaround",
                  body: "Most MVP builds complete in 4–8 weeks. I define scope clearly and stick to it.",
                },
                {
                  icon: Shield,
                  title: "Production Quality",
                  body: "Every system includes error handling, logging, monitoring, and documentation from day one.",
                },
                {
                  icon: Lock,
                  title: "Full Ownership",
                  body: "You own all code, models, and infrastructure. No vendor lock-in, ever.",
                },
                {
                  icon: Users,
                  title: "Direct Access",
                  body: "You always talk to the engineer who built it — not a project manager or sales rep.",
                },
                {
                  icon: Activity,
                  title: "Post-Launch Support",
                  body: "I monitor, iterate, and fix issues after launch. I don't disappear after delivery.",
                },
                {
                  icon: Database,
                  title: "Data Security",
                  body: "Your data never leaves your environment unless you explicitly require it. NDA on day one.",
                },
                {
                  icon: Globe,
                  title: "Remote-Native",
                  body: "I work with clients globally. Async-first with fast, direct communication.",
                },
                {
                  icon: MessageSquare,
                  title: "Clear Communication",
                  body: "Weekly updates, clear milestones, and honest timelines — no surprises.",
                },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className="reveal glass-card rounded-2xl p-5 sm:p-6 transition-all hover:border-[#3B82F6]/50"
                  style={{ transitionDelay: `${(i % 4) * 50}ms` }}
                >
                  <div className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-xl bg-gradient-brand mb-3 sm:mb-4">
                    <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#0a0e1a]" />
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 lg:py-20 xl:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center lg:px-8">
            <div className="reveal rounded-2xl sm:rounded-3xl border border-border bg-gradient-to-br from-[#3FD3E8]/[0.06] to-[#6C5CE7]/[0.06] p-8 sm:p-10 lg:p-12">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold">
                Ready to get started?
              </h2>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg text-muted-foreground px-2">
                Tell me your challenge. I'll respond with a focused plan within
                one business day.
              </p>
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-brand px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] text-sm sm:text-base font-bold text-[#0a0e1a] shadow-[0_0_50px_-10px_rgba(63,211,232,0.6)] transition-all hover:scale-105"
                >
                  Start a Project <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-border bg-card px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] text-sm sm:text-base font-semibold transition-all hover:border-[#06B6D4] hover:text-[#06B6D4]"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}

