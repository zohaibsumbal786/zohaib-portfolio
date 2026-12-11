import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportError } from "../lib/error-reporting";
import { AIChatbot } from "@/components/ai-chatbot";
import { ContentProtection } from "@/components/content-protection";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollToTop } from "@/components/page-transition";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. You can try refreshing or head back
          home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: "Zohaib Ahmed Khan Sumbal — Data Scientist & AI Engineer | Pakistan" },
        {
          name: "description",
          content:
            "Professional Data Scientist & AI Engineer from Pakistan specializing in agentic AI systems, machine learning, computer vision, RAG, IoT, and full-stack development. BS Data Science graduate from MNSUAM. Building production-ready AI applications worldwide.",
        },
        {
          name: "keywords",
          content: "Data Scientist Pakistan, AI Engineer Pakistan, Machine Learning Consultant Pakistan, Data Scientist Multan, AI Developer for hire, RAG Systems Expert, Computer Vision Engineer, Agentic AI, Machine Learning Expert USA, AI Consultant UAE, IoT Developer Europe, Full Stack Developer, AI Consultant, Zohaib Ahmed Khan Sumbal, MNSUAM, Multan, Muzaffargarh, Artificial Intelligence Services, Deep Learning Engineer, NLP Expert, ChatGPT Integration, Custom AI Solutions",
        },
        { name: "author", content: "Zohaib Ahmed Khan Sumbal" },
        { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
        { name: "language", content: "English" },
        { name: "revisit-after", content: "7 days" },
        { name: "distribution", content: "global" },
        { name: "rating", content: "general" },
        { name: "referrer", content: "no-referrer-when-downgrade" },
        { name: "format-detection", content: "telephone=no" },
        { name: "mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-capable", content: "yes" },
        { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
        { name: "apple-mobile-web-app-title", content: "Zohaib - AI Engineer" },
        { name: "theme-color", content: "#07111f" },
        { name: "msapplication-TileColor", content: "#07111f" },
        
        // Open Graph / Facebook
        {
          property: "og:type",
          content: "profile",
        },
        {
          property: "og:url",
          content: "https://zohaib-portfolio-7gi.pages.dev/",
        },
        {
          property: "og:title",
          content: "Zohaib Ahmed Khan Sumbal — Data Scientist & AI Engineer",
        },
        {
          property: "og:description",
          content:
            "Professional Data Scientist & AI Engineer from Pakistan. Building intelligent systems with AI, machine learning, computer vision, and full-stack engineering. 30+ projects delivered worldwide.",
        },
        {
          property: "og:image",
          content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg",
        },
        {
          property: "og:image:width",
          content: "1200",
        },
        {
          property: "og:image:height",
          content: "630",
        },
        {
          property: "og:site_name",
          content: "Zohaib Ahmed Khan Sumbal Portfolio",
        },
        {
          property: "og:locale",
          content: "en_US",
        },
        {
          property: "og:locale:alternate",
          content: "en_GB",
        },
        {
          property: "og:locale:alternate",
          content: "en_AE",
        },
        
        // Twitter
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:creator", content: "@zohaibsumbal786" },
        { name: "twitter:site", content: "@zohaibsumbal786" },
        {
          name: "twitter:url",
          content: "https://zohaib-portfolio-7gi.pages.dev/",
        },
        {
          name: "twitter:title",
          content: "Zohaib Ahmed Khan Sumbal — Data Scientist & AI Engineer",
        },
        {
          name: "twitter:description",
          content:
            "Professional Data Scientist & AI Engineer from Pakistan. 30+ AI/ML projects | RAG Systems | Computer Vision | IoT | Full-Stack Development.",
        },
        {
          name: "twitter:image",
          content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg",
        },
        
        // Geographic SEO
        { name: "geo.region", content: "PK-MUZ;US;AE;SA;QA;KW" },
        { name: "geo.placename", content: "Muzaffargarh, Pakistan; Remote Worldwide" },
        { name: "geo.position", content: "30.0704;71.1931" },
        { name: "ICBM", content: "30.0704, 71.1931" },
      ],
      scripts: [
        // JSON-LD Structured Data with @graph for Enhanced SEO
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": "https://zohaib-portfolio-7gi.pages.dev/#website",
                "url": "https://zohaib-portfolio-7gi.pages.dev/",
                "name": "Zohaib Ahmed Khan Sumbal - Data Scientist & AI Engineer",
                "description": "Professional Data Scientist & AI Engineer specializing in agentic AI, machine learning, computer vision, and full-stack development.",
                "publisher": {
                  "@id": "https://zohaib-portfolio-7gi.pages.dev/#person"
                },
                "inLanguage": "en-US",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": "https://zohaib-portfolio-7gi.pages.dev/?s={search_term_string}"
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@type": "Person",
                "@id": "https://zohaib-portfolio-7gi.pages.dev/#person",
                "name": "Zohaib Ahmed Khan Sumbal",
                "url": "https://zohaib-portfolio-7gi.pages.dev/",
                "image": {
                  "@type": "ImageObject",
                  "url": "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg",
                  "width": 1200,
                  "height": 630
                },
                "jobTitle": "Data Scientist & AI Engineer",
                "worksFor": {
                  "@type": "Organization",
                  "name": "Freelance / Consultant"
                },
                "alumniOf": {
                  "@type": "CollegeOrUniversity",
                  "name": "Minhaj University Lahore",
                  "alternateName": "MNSUAM"
                },
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Muzaffargarh",
                  "addressRegion": "Punjab",
                  "addressCountry": "PK"
                },
                "email": "zohaibsumbal786@gmail.com",
                "telephone": "+923007651469",
                "sameAs": [
                  "https://www.linkedin.com/in/zohaib-ahmed-khan-sumbal-5257",
                  "https://github.com/zohaibsumbal786"
                ],
                "knowsAbout": [
                  "Artificial Intelligence",
                  "Machine Learning",
                  "Data Science",
                  "Computer Vision",
                  "Natural Language Processing",
                  "Deep Learning",
                  "Agentic AI Systems",
                  "RAG Systems",
                  "IoT Development",
                  "Full Stack Development",
                  "Python",
                  "TensorFlow",
                  "PyTorch",
                  "React",
                  "Node.js"
                ],
                "hasOccupation": {
                  "@type": "Occupation",
                  "name": "Data Scientist & AI Engineer",
                  "occupationLocation": {
                    "@type": "Country",
                    "name": "Pakistan"
                  },
                  "skills": [
                    "Python",
                    "TensorFlow",
                    "PyTorch",
                    "React",
                    "Node.js",
                    "Machine Learning",
                    "Deep Learning",
                    "Computer Vision",
                    "NLP",
                    "LangChain",
                    "OpenCV"
                  ]
                }
              },
              {
                "@type": "ProfessionalService",
                "@id": "https://zohaib-portfolio-7gi.pages.dev/#service",
                "name": "Zohaib Ahmed Khan Sumbal - AI & Data Science Services",
                "url": "https://zohaib-portfolio-7gi.pages.dev/services",
                "description": "Professional AI engineering and data science services including agentic AI systems, machine learning models, computer vision solutions, RAG systems, IoT development, and full-stack applications.",
                "provider": {
                  "@id": "https://zohaib-portfolio-7gi.pages.dev/#person"
                },
                "areaServed": [
                  {
                    "@type": "Country",
                    "name": "Pakistan"
                  },
                  {
                    "@type": "Country",
                    "name": "United States"
                  },
                  {
                    "@type": "Country",
                    "name": "United Arab Emirates"
                  },
                  {
                    "@type": "Place",
                    "name": "Europe"
                  }
                ],
                "serviceType": [
                  "AI Agent Development",
                  "Machine Learning Consulting",
                  "Computer Vision Solutions",
                  "RAG System Implementation",
                  "IoT Development",
                  "Full Stack Development",
                  "Data Science Consulting",
                  "Custom AI Solutions"
                ],
                "priceRange": "$$",
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "AI & Data Science Services",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "AI Agents & Automation",
                        "description": "Autonomous AI agents for business automation, customer support, lead qualification, and workflow optimization"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Machine Learning Solutions",
                        "description": "Custom ML models, predictive analytics, and intelligent systems for business insights"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Computer Vision Systems",
                        "description": "Object detection, image classification, facial recognition, and video analytics solutions"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "RAG & NLP Systems",
                        "description": "Retrieval-Augmented Generation systems, chatbots, and natural language processing solutions"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "IoT Development",
                        "description": "Smart device integration, sensor networks, and IoT automation systems"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Full Stack Development",
                        "description": "Modern web applications with React, Node.js, and cloud deployment"
                      }
                    }
                  ]
                }
              }
            ]
          })
        },
        // Organization Schema
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Zohaib Sumbal AI Engineering",
            "url": "https://zohaib-portfolio-7gi.pages.dev",
            "logo": "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg",
            "sameAs": [
              "https://www.linkedin.com/in/zohaib-ahmed-bb4483369",
              "https://github.com/zohaibsumbal786"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+923061032323",
              "contactType": "Customer Service",
              "email": "zohaibsumbal8@gmail.com",
              "areaServed": ["PK", "US", "AE", "SA", "QA", "KW", "GB"],
              "availableLanguage": ["English", "Urdu"]
            }
          })
        }
      ],
      links: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/favicon.svg",
        },
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
        },
        { rel: "canonical", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en-US", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en-GB", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en-AE", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en-SA", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "en-PK", href: "https://zohaib-portfolio-7gi.pages.dev/" },
        { rel: "alternate", hrefLang: "x-default", href: "https://zohaib-portfolio-7gi.pages.dev/" },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = saved || 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch(e) {}
              })()
            `
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Security: Content protection against scraping */}
      <ContentProtection />
      
      {/* Custom cursor for premium feel (desktop only) */}
      <CustomCursor />
      
      {/* Scroll to top on route change */}
      <ScrollToTop />
      
      {/* Theme Switcher - Top Right Corner */}
      <ThemeSwitcher />
      
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <div className="page-transition-enter-active">
        <Outlet />
      </div>
      
      {/* AI Chatbot */}
      <AIChatbot />
    </QueryClientProvider>
  );
}
