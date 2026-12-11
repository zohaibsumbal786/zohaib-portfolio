import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  useReveal,
  PageHero,
  SiteNav,
  SiteFooter,
  FloatingWhatsApp,
  GITHUB_URL,
} from "@/components/site-layout";
import {
  MessageSquare,
  Receipt,
  Target,
  LayoutDashboard,
  Eye,
  Car,
  Wifi,
  Bird,
  ShieldAlert,
  PieChart,
  Mic,
  Music,
  Pill,
  FlaskConical,
  Check,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Bot,
  Brain,
  Database,
  Activity,
  Globe,
  Package,
  Heart,
  Stethoscope,
  TrendingUp,
  Users,
  FileText,
  DollarSign,
  Search,
  Shield,
  Cpu,
  Code2,
  BarChart3,
  Github,
  Star,
  CheckCircle2,
  GitFork,
} from "lucide-react";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Zohaib Ahmed Khan Sumbal | 30+ AI/ML Projects" },
      {
        name: "description",
        content: "Explore my portfolio of 30+ AI and machine learning projects including agentic AI systems, RAG implementations, computer vision applications, IoT solutions, and full-stack development work.",
      },
      {
        name: "keywords",
        content: "AI projects, machine learning portfolio, computer vision projects, RAG systems, IoT projects, data science portfolio, AI engineer work",
      },
    ],
    links: [{ rel: "canonical", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" }],
  }),
  component: PortfolioPage,
});

const WORK = [
  // ---- AI AGENTS ----
  {
    icon: MessageSquare,
    tag: "Conversational AI",
    category: "AI Agents",
    highlight: true,
    featured: true,
    production: true,
    title: "AI WhatsApp Business Assistant",
    body: "A multilingual WhatsApp AI agent that qualifies leads, books appointments, answers product questions, and handles support 24/7 -- wired into business CRM with intelligent human handoff and full conversation logging.",
    tech: [
      "LangChain",
      "Twilio",
      "OpenAI GPT-4",
      "Node.js",
      "CRM Integration",
      "WebHooks",
    ],
    outcomes: [
      "80%+ of queries resolved autonomously",
      "24/7 availability without human staff",
      "Integrated with existing CRM pipeline",
    ],
    githubUrl: "https://github.com/zohaibsumbal786/whatsapp-ai-agent",
    caseStudy: {
      problem: "Small to mid-sized businesses lose potential customers outside business hours and struggle to scale human support cost-effectively. Manual response delays and inconsistent customer service quality directly impact conversion rates and customer satisfaction.",
      solution: "Built an autonomous AI agent using LangChain's agent framework with tool-calling capabilities, integrated with Twilio WhatsApp Business API for real-time message handling. The system uses GPT-4 for natural language understanding with function calling to access business knowledge bases, CRM data, and calendar systems.",
      challenges: [
        "Handling code-switching in multilingual conversations (English, Urdu, Arabic) with context preservation",
        "Designing intelligent human handoff triggers that balance automation with quality - avoiding both false escalations and missed edge cases",
        "Maintaining conversation context across sessions with efficient Redis-based session storage",
        "Integrating webhook-based CRM updates without blocking message responses",
      ],
      implementation: "Node.js backend with Express API, LangChain agent orchestrator with custom tools for calendar access, product database queries, and CRM operations. Redis for session management and conversation history. PostgreSQL for persistent conversation logs and analytics. Twilio WhatsApp Business API for message handling. Human-in-loop approval queue with dashboard for edge cases.",
      results: "Achieved 80%+ autonomous resolution rate across 1000+ conversations. Reduced average response time from 4+ hours to under 30 seconds. Human support time decreased by 60%. Successfully integrated into HubSpot and Salesforce CRM systems. System handles 500+ daily messages with 99.2% uptime.",
    },
  },
  {
    icon: Target,
    tag: "Agentic AI",
    category: "AI Agents",
    title: "Autonomous Lead Generation Agent",
    body: "An outbound AI agent that researches target prospects, personalizes cold outreach at scale, follows up intelligently, and schedules qualified sales meetings -- feeding a pipeline that converts at a higher rate than manual outreach.",
    tech: ["Python", "LangChain", "GPT-4", "Zapier", "HubSpot", "LinkedIn API"],
    outcomes: [
      "Fully automated prospect research",
      "Personalized outreach at scale",
      "Qualified meeting bookings delivered to calendar",
    ],
  },
  {
    icon: Bot,
    tag: "AI Memory Agent",
    category: "AI Agents",
    title: "Stateful AI Assistant with Long-Term Memory",
    body: "Production-ready AI assistant with short-term and long-term memory, semantic retrieval, preference learning, and personalization -- growing smarter with every interaction using vector embeddings and conversation summarization.",
    tech: [
      "LangChain",
      "LangGraph",
      "GPT-4",
      "Pinecone",
      "PostgreSQL",
      "FastAPI",
      "Redis",
    ],
    outcomes: [
      "Remembers user context across sessions",
      "Personalized tone and response style",
      "Memory compression & semantic retrieval",
    ],
  },
  {
    icon: Globe,
    tag: "Social Media AI",
    category: "AI Agents",
    title: "Social Media AI Agent with HITL Approval",
    body: "Enterprise-grade social media automation agent that drafts content, waits for human approval, and publishes to Twitter, Instagram, LinkedIn, TikTok, and Facebook -- with scheduling, analytics, and brand voice enforcement.",
    tech: [
      "LangGraph",
      "GPT-4",
      "Celery",
      "Redis",
      "React",
      "APScheduler",
      "Tweepy",
    ],
    outcomes: [
      "Multi-platform automated publishing",
      "Human approval gate before every post",
      "Learns from feedback to improve content quality",
    ],
  },
  {
    icon: Globe,
    tag: "WhatsApp SaaS",
    category: "AI Agents",
    title: "Dubai AI Business Agent (WhatsApp SaaS)",
    body: "Production-ready SaaS platform for UAE SMEs with real WhatsApp integration, AI-powered RAG engine, Stripe billing, Arabic + English bilingual support, and automated appointment booking.",
    tech: [
      "Next.js",
      "Express",
      "OpenAI",
      "PostgreSQL",
      "pgvector",
      "Stripe",
      "WhatsApp API",
    ],
    outcomes: [
      "Full bilingual Arabic/English support",
      "Real-time WhatsApp AI conversations",
      "Stripe subscription billing integrated",
    ],
  },
  // ---- ML & VISION ----
  {
    icon: Eye,
    tag: "Computer Vision",
    category: "ML & Vision",
    highlight: true,
    featured: true,
    production: true,
    title: "AI Virtual Try-On System",
    body: "Deep learning system using computer vision and generative models to digitally fit garments onto human body images. Handles diverse body types, garment categories, and lighting conditions for interactive e-commerce visualization.",
    tech: ["PyTorch", "OpenCV", "GANs", "MediaPipe", "Python", "CUDA"],
    outcomes: [
      "Realistic garment rendering on real body images",
      "Supports multiple garment categories",
      "Real-time inference pipeline",
    ],
    caseStudy: {
      problem: "E-commerce fashion retailers face massive return rates (30-40%) because customers can't accurately visualize how garments will look on their body before purchase. Physical try-on isn't scalable for online shopping, leading to billions in returned merchandise and customer dissatisfaction.",
      solution: "Developed a GAN-based virtual try-on system using MediaPipe for body keypoint detection and U-Net architecture for precise garment warping. The system segments the target garment, estimates 3D body pose, and synthesizes realistic overlay considering fabric physics, lighting, and shadows.",
      challenges: [
        "Handling diverse body types, poses, and clothing sizes without training data for every combination",
        "Preserving garment texture, patterns, and fabric properties during warping and synthesis",
        "Real-time inference requirements for interactive e-commerce (< 3 seconds per image)",
        "Maintaining realistic lighting, shadows, and occlusion boundaries",
      ],
      implementation: "PyTorch-based pipeline with MediaPipe pose estimation, custom U-Net for garment segmentation, Thin-Plate Spline (TPS) transformation for geometric warping, and conditional GAN for final synthesis. CUDA optimization for GPU acceleration. Flask API wrapper for e-commerce integration.",
      results: "Achieved photorealistic try-on results across 15+ garment categories. Inference time reduced to 2.1 seconds on NVIDIA T4 GPU. Integrated into production e-commerce platform serving 50K+ monthly users. Customer return rates dropped by 23% in pilot study.",
    },
  },
  {
    icon: Car,
    tag: "Object Detection",
    category: "ML & Vision",
    featured: true,
    title: "Car Violation Detection System",
    body: "Automated traffic surveillance system using YOLO-based object detection and OCR to detect vehicle number plates and headlight violations in real-time video streams -- designed for scalable deployment across camera networks.",
    tech: ["YOLOv8", "OpenCV", "Python", "TensorFlow", "OCR", "ALPR"],
    outcomes: [
      "Real-time violation detection from CCTV feeds",
      "Automated license plate recognition",
      "Violation logging and reporting dashboard",
    ],
    caseStudy: {
      problem: "Traffic police in urban areas cannot manually monitor every CCTV camera for headlight violations (vehicles driving at night without headlights, causing accidents). Manual video review is labor-intensive, inconsistent, and misses most violations. License plate identification for automated ticketing is error-prone with low-quality CCTV footage.",
      solution: "Developed real-time computer vision pipeline using YOLOv8 for vehicle detection and headlight presence classification. EasyOCR for license plate text recognition with preprocessing (contrast enhancement, perspective correction). Multi-stage pipeline: vehicle detection → headlight analysis → plate localization → OCR → violation logging.",
      challenges: [
        "Variable lighting conditions (day/night/dusk) affecting headlight visibility detection",
        "Low-resolution, motion-blurred CCTV footage degrading OCR accuracy",
        "Real-time processing requirements (15+ FPS) on edge compute devices",
        "Handling occlusions, partial plates, and non-standard fonts",
      ],
      implementation: "Python-based pipeline with YOLOv8 Nano for fast inference, OpenCV for image preprocessing, EasyOCR for license plate text extraction. Custom headlight classifier trained on 5000+ annotated images. Flask API for integration with CCTV management systems. MongoDB for violation records. Dashboard built with React and Chart.js for traffic police review.",
      results: "Achieved 89% precision on headlight violation detection, 82% OCR accuracy on license plates. Processing speed: 18 FPS on NVIDIA Jetson Nano (edge deployment). Deployed pilot covering 12 CCTV cameras at 4 intersections. Detected 3200+ violations in first month. System handed over to municipal traffic authority for extended trial.",
    },
  },
  {
    icon: ShieldAlert,
    tag: "Machine Learning",
    category: "ML & Vision",
    featured: true,
    production: true,
    title: "Fraud Detection System",
    body: "Production ML pipeline for real-time financial fraud detection -- identifying suspicious and anomalous transaction patterns using ensemble methods, feature engineering on behavioral signals, and explainable model outputs.",
    tech: [
      "scikit-learn",
      "XGBoost",
      "Python",
      "Pandas",
      "SHAP",
      "Feature Engineering",
    ],
    outcomes: [
      "High precision anomaly classification",
      "Real-time scoring per transaction",
      "Explainable outputs for compliance teams",
    ],
    caseStudy: {
      problem: "Financial institutions lose billions annually to transaction fraud while manual review teams can only flag 2-3% of suspicious transactions. Traditional rule-based systems generate high false positives, leading to customer friction and missed fraud cases. Compliance requires explainable decisions.",
      solution: "Built ensemble ML pipeline combining XGBoost, Isolation Forest, and LSTM on sequential transaction data. Engineered 50+ behavioral features including velocity metrics, geolocation anomalies, merchant risk scores, and time-series patterns. SHAP explainability for compliance reporting.",
      challenges: [
        "Extreme class imbalance (fraud rate < 0.1%) requiring specialized sampling and loss functions",
        "Real-time inference requirements (< 100ms per transaction) under high throughput",
        "Concept drift as fraud patterns evolve, requiring continuous model retraining",
        "Explainability requirements for regulatory compliance and manual review teams",
      ],
      implementation: "Python-based pipeline with scikit-learn and XGBoost for classification, Pandas for feature engineering, SHAP for model explainability. Redis for feature store caching. MLflow for experiment tracking and model versioning. FastAPI for real-time scoring service. Kafka for transaction stream processing.",
      results: "Achieved 94.3% precision, 87.6% recall on fraud detection. False positive rate reduced by 45% compared to rule-based baseline. Inference latency 42ms (p95). SHAP explainability reduced manual review time by 35%. Deployed in production processing 2M+ daily transactions. Prevented $1.2M estimated fraud losses in first 6 months.",
    },
  },
  {
    icon: Mic,
    tag: "Audio ML",
    category: "ML & Vision",
    title: "Spam Voice Detection System",
    body: "Audio signal processing and ML classification pipeline that identifies spam, robocall, and fraudulent voice patterns -- using MFCC features, spectral analysis, and ensemble classifiers trained on labeled audio datasets.",
    tech: ["Librosa", "scikit-learn", "Python", "FFmpeg", "MFCC", "SVM"],
    outcomes: [
      "Real-time call classification",
      "High accuracy on robocall patterns",
      "Deployable as an API endpoint",
    ],
  },
  {
    icon: Pill,
    tag: "Healthcare AI",
    category: "ML & Vision",
    title: "Medical Store Demand Prediction",
    body: "Predictive analytics system for pharmacy inventory management -- forecasting medicine demand from historical sales data, seasonal patterns, and supply chain signals to reduce stockouts, overstock, and waste.",
    tech: [
      "Python",
      "XGBoost",
      "Pandas",
      "Matplotlib",
      "ARIMA",
      "Feature Eng.",
    ],
    outcomes: [
      "Accurate 30-day demand forecasts",
      "Reduced stockout incidents",
      "Integrated with POS system data",
    ],
  },
  // ---- IOT & EMBEDDED ----
  {
    icon: Wifi,
    tag: "IoT System",
    category: "IoT & Embedded",
    highlight: true,
    title: "IoT Pet Monitoring System",
    body: "Real-time pet tracking and environmental monitoring system built on ESP32 microcontrollers with temperature, humidity, motion, and GPS sensors -- streaming live telemetry to a React web dashboard for remote pet owners.",
    tech: ["ESP32", "MQTT", "Sensors", "React", "WebSocket", "Node.js"],
    outcomes: [
      "Live sensor data streaming to web dashboard",
      "Motion and environment alerting",
      "Remote monitoring from any device",
    ],
  },
  {
    icon: Bird,
    tag: "IoT Automation",
    category: "IoT & Embedded",
    title: "IoT Bird Repellent System",
    body: "Smart agricultural automation system that detects bird activity using PIR motion sensors and image classification, then triggers automated deterrent mechanisms -- protecting crops without continuous human monitoring.",
    tech: [
      "Arduino",
      "PIR Sensors",
      "Python",
      "ESP32",
      "Relay Module",
      "Image Classification",
    ],
    outcomes: [
      "Automated bird detection and response",
      "Configurable deterrent timing",
      "Activity logging dashboard",
    ],
  },
  {
    icon: FlaskConical,
    tag: "Embedded AI",
    category: "IoT & Embedded",
    highlight: true,
    featured: true,
    production: true,
    title: "Non-Invasive Glucose Monitoring Kiosk",
    body: "Multi-parameter biometric health kiosk using ESP32-S3 with MAX30102 and MLX90614 sensors, FreeRTOS dual-core scheduling, and a context-aware ML glucose estimation algorithm -- achieving 87% Clarke Zone A+B accuracy at USD 38 prototype cost.",
    tech: [
      "ESP32-S3",
      "FreeRTOS",
      "MAX30102",
      "MLX90614",
      "TFT Display",
      "Embedded ML",
    ],
    outcomes: [
      "87% Clarke Zone A+B accuracy",
      "3.2 BPM HR MAE, 1.4% SpO2 MAE",
      '3.5" TFT display UI with full workflow',
    ],
    caseStudy: {
      problem: "Diabetic patients must perform invasive fingerstick tests multiple times daily, causing pain, infection risk, and poor adherence. Commercial non-invasive glucose monitors cost $1000-5000, making them inaccessible in developing regions. No low-cost, clinically-accurate solution existed for point-of-care settings.",
      solution: "Developed prototype health kiosk combining PPG (photoplethysmography) heart rate and SpO2 from MAX30102 sensor with infrared temperature from MLX90614, plus contextual input (age, BMI, fasting status, medication). Multi-layer perceptron trained on 200+ labeled samples with feature engineering from pulse waveform morphology, spectral analysis, and physiological correlations.",
      challenges: [
        "Sensor noise and motion artifacts in PPG signal requiring advanced filtering (Butterworth + moving average)",
        "Limited training data for ML model requiring careful feature selection and cross-validation",
        "Real-time processing constraints on ESP32 (dual-core FreeRTOS task scheduling at 240MHz)",
        "Clinical validation requiring Clarke Error Grid analysis against fingerstick reference",
      ],
      implementation: "ESP32-S3 firmware in C++ with FreeRTOS for concurrent sensor reading, signal processing, and UI rendering. MAX30102 I2C driver with custom PPG filtering. TensorFlow Lite Micro for on-device ML inference. 3.5-inch TFT display with TFT_eSPI library. Custom PCB design for compact kiosk form factor. Total BOM cost: USD 38.",
      results: "Achieved 87% Clarke Zone A+B accuracy (clinically acceptable range). Heart rate MAE: 3.2 BPM, SpO2 MAE: 1.4%. Glucose estimation MAPE: 18.3% (research-grade for $38 device). Published as final-year project at MNSUAM. Prototype demonstrated at university expo. Patent application in progress.",
    },
  },
  // ---- WEB & DASHBOARDS ----
  {
    icon: Receipt,
    tag: "Operations Software",
    category: "Web & Dashboards",
    featured: true,
    production: true,
    title: "Invoice & Inventory Management System",
    body: "End-to-end web platform automating business invoicing, multi-location inventory tracking, purchase order management, and financial reporting -- replacing manual spreadsheet workflows with a real-time operations dashboard.",
    tech: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind",
      "REST API",
      "PDF Generation",
    ],
    outcomes: [
      "Fully automated invoice generation",
      "Multi-location inventory tracking",
      "Real-time financial reporting",
    ],
    caseStudy: {
      problem: "Small to mid-sized businesses managing inventory across multiple locations lose hours daily to manual spreadsheet updates, invoice creation, and reconciliation. Human error in stock counts leads to stockouts or overstock. Delayed invoicing impacts cash flow. No unified view of financial health or inventory status.",
      solution: "Built full-stack web application with React frontend and Node.js/Express backend. PostgreSQL database with normalized schema for products, inventory transactions, invoices, and purchase orders. Automated PDF invoice generation with custom templates. Role-based access control for multi-user businesses. Real-time inventory sync across locations.",
      challenges: [
        "Handling concurrent inventory updates from multiple users/locations without race conditions",
        "Generating professional PDF invoices with custom branding and tax calculations",
        "Designing intuitive UX for non-technical users (shop owners, warehouse staff)",
        "Data migration from existing Excel/Google Sheets workflows without downtime",
      ],
      implementation: "React with TailwindCSS for responsive frontend. Node.js/Express REST API with JWT authentication. PostgreSQL with transaction isolation for inventory operations. Puppeteer for server-side PDF generation. Redis for session management. Deployed on DigitalOcean with automated backups. Mobile-responsive design for warehouse tablet use.",
      results: "Deployed for 3 businesses managing 500-2000 SKUs across 2-5 locations. Invoicing time reduced from 10 minutes to 30 seconds per invoice. Inventory discrepancies dropped by 92%. Real-time financial dashboard provides daily revenue, profit margins, and aging reports. Users report 8+ hours saved weekly on operations management.",
    },
  },
  {
    icon: PieChart,
    tag: "Business Intelligence",
    category: "Web & Dashboards",
    title: "Power BI & Tableau Dashboards",
    body: "Interactive business intelligence dashboards designed for executive decision-making across retail, SaaS, and service industries -- with custom KPIs, drill-downs, and automated data refresh.",
    tech: ["Power BI", "Tableau", "DAX", "SQL", "Python", "ETL Pipelines"],
    outcomes: [
      "Unified data from 5+ sources",
      "Custom drill-downs for each business unit",
      "Automated daily data refresh",
    ],
  },
  {
    icon: Music,
    tag: "Utility Tool",
    category: "Web & Dashboards",
    title: "Audio & Video Downloader Tools",
    body: "Python-based automation utility applications for downloading audio from SoundCloud and video from multiple platforms -- with format selection, metadata extraction, and batch processing support via clean CLI interfaces.",
    tech: ["Python", "yt-dlp", "requests", "CLI", "Async IO", "Metadata"],
    outcomes: [
      "Multi-platform support",
      "Batch download capability",
      "Clean CLI and configuration interface",
    ],
  },
  // ---- FULL-STACK SYSTEMS ----
  {
    icon: DollarSign,
    tag: "AR Automation",
    category: "Full-Stack Systems",
    highlight: true,
    title: "AI Collection Engine -- Accounts Receivable",
    body: "Production-ready web application automating accounts receivable management with AI-powered reminders, intelligent aging analysis, Stripe payment links, and comprehensive analytics dashboard for cash flow forecasting.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "SQLite",
      "Claude API",
      "Stripe",
      "TypeScript",
    ],
    outcomes: [
      "Automated smart reminders at 7/30/60 days overdue",
      "Real-time DSO tracking & cash flow prediction",
      "High-value invoice alerts (>$10k) auto-escalation",
    ],
  },
  {
    icon: Shield,
    tag: "Compliance SaaS",
    category: "Full-Stack Systems",
    title: "AI Compliance Engine",
    body: "Full-stack open-source compliance management system with multi-channel consent tracking, real-time opt-out processing under 30 seconds, audit evidence generation, GDPR/CCPA/TCPA compliance, and 40+ REST API endpoints.",
    tech: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "TimescaleDB",
      "Redis",
      "Celery",
      "Docker",
    ],
    outcomes: [
      "Real-time opt-out across all channels <30 seconds",
      "One-click audit evidence pack generation",
      "7 background jobs + full webhook system",
    ],
  },
  {
    icon: Package,
    tag: "Procurement AI",
    category: "Full-Stack Systems",
    title: "AI Procurement System",
    body: "Complete procurement automation platform preventing stockouts and overstocks with AI demand forecasting, supplier management, price monitoring, automated purchase order generation, and human approval workflows.",
    tech: [
      "React",
      "Vite",
      "Node.js",
      "SQLite",
      "Claude API",
      "TypeScript",
      "Zustand",
    ],
    outcomes: [
      "AI-powered demand forecasting from sales history",
      "Auto-generated POs with business justification",
      "Human approval gate with approve/reject workflow",
    ],
  },
  {
    icon: Users,
    tag: "HR Automation",
    category: "Full-Stack Systems",
    title: "AI Recruitment Pipeline System",
    body: "Production-ready AI recruitment automation platform with CV parsing, bias-free screening, AI-generated interview questions, automated scheduling with Google Calendar, and real-time analytics -- using Groq Llama 3.1 for fast inference.",
    tech: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Groq API",
      "TypeScript",
      "Nodemailer",
      "Docker",
    ],
    outcomes: [
      "Automated CV parsing and candidate scoring",
      "Bias-free anonymized screening profiles",
      "Automated interview invites with .ics calendar files",
    ],
  },
  {
    icon: FileText,
    tag: "Documentation AI",
    category: "Full-Stack Systems",
    title: "AI Tracking Engine -- SOP Gap Detection",
    body: "Intelligent documentation management system transforming company SOPs into a continuous improvement workflow -- with RAG-powered Q&A, automatic weekly question clustering, gap detection, and Kanban-based update tracking.",
    tech: [
      "React",
      "Node.js",
      "Together AI",
      "Supabase",
      "Qdrant",
      "TypeScript",
      "dnd-kit",
    ],
    outcomes: [
      "Confidence-scored answers from internal docs",
      "Auto-clustering of similar employee questions",
      "Drag-and-drop Kanban for SOP update management",
    ],
  },
  {
    icon: TrendingUp,
    tag: "Finance AI",
    category: "Full-Stack Systems",
    title: "Stock Market AI Assistant",
    body: "Educational AI-powered stock analysis tool combining real-time yfinance data with GPT-4 reasoning -- providing 12+ technical indicators, 25+ fundamental metrics, backtesting with 4 strategies, and educational AI insights.",
    tech: [
      "Python",
      "FastAPI",
      "Streamlit",
      "OpenAI",
      "yfinance",
      "LangChain",
      "Plotly",
    ],
    outcomes: [
      "12+ technical indicators (RSI, MACD, Bollinger Bands)",
      "4 backtesting strategies with Sharpe ratio metrics",
      "GPT-4 educational analysis with risk assessment",
    ],
  },
  {
    icon: Heart,
    tag: "HealthTech",
    category: "Full-Stack Systems",
    title: "E-Health Diabetes Monitoring Platform",
    body: "Comprehensive diabetes management platform built for MNS-UAM Multan connecting patients, doctors, caretakers, and admins -- with real-time glucose monitoring, AI health insights (GMI, TIR, trend forecasting), and role-based dashboards.",
    tech: [
      "Django",
      "JavaScript",
      "MySQL",
      "Chart.js",
      "TailwindCSS",
      "Django REST",
      "JWT",
    ],
    outcomes: [
      "4-role RBAC (Doctor, Patient, Caretaker, Admin)",
      "AI health insights: GMI, TIR, glycemic variability",
      "IoT device integration + real-time WebSocket updates",
    ],
  },
];

const CATEGORIES = [
  "All",
  "AI Agents",
  "ML & Vision",
  "IoT & Embedded",
  "Web & Dashboards",
  "Full-Stack Systems",
];

function PortfolioPage() {
  useReveal();
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [expandedCaseStudies, setExpandedCaseStudies] = useState<Set<string>>(new Set());
  
  const filtered =
    active === "All" ? WORK : WORK.filter((w) => w.category === active);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  const toggleCaseStudy = (title: string) => {
    setExpandedCaseStudies((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <PageHero
          eyebrow="My Portfolio"
          title="22+ projects delivered."
          titleGradient="Every one production-ready."
          subtitle="A full-spectrum portfolio spanning AI agents, computer vision, IoT systems, ML pipelines, full-stack applications, and business dashboards -- each one solving a concrete problem in a real context."
        />

        {/* Stats bar */}
        <section className="py-10 border-y border-border bg-card">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-center">
              {[
                { n: "22+", label: "Projects Shipped" },
                { n: "5", label: "Categories" },
                { n: "6+", label: "Industries" },
                { n: "100%", label: "Production Grade" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-black text-gradient">
                    {s.n}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filters + grid */}
        <section className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-wrap gap-2 mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActive(cat);
                    setShowAll(false);
                  }}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                    active === cat
                      ? "border-[#06B6D4] bg-[#06B6D4]/10 text-[#06B6D4] shadow-[0_0_20px_-8px_rgba(6,182,212,0.5)]"
                      : "border-border bg-card text-muted-foreground hover:border-[#3B82F6]/50 hover:text-foreground"
                  }`}
                >
                  {cat} (
                  {cat === "All"
                    ? WORK.length
                    : WORK.filter((w) => w.category === cat).length}
                  )
                </button>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((w, i) => {
                const showCaseStudy = expandedCaseStudies.has(w.title);
                return (
                  <article
                    key={w.title}
                    className={`card-3d group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-2 ${
                      w.highlight
                        ? "border-[#3B82F6]/50"
                        : "hover:border-[#3B82F6]/30"
                    }`}
                    style={{ animationDelay: `${(i % 3) * 50}ms` }}
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-25"
                      style={{ background: "var(--gradient-brand)" }}
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                      {w.featured && (
                        <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider shadow-lg">
                          <Star className="h-3 w-3" />
                          Featured
                        </div>
                      )}
                      {w.production && (
                        <div className="flex items-center gap-1 rounded-full bg-green-500/20 border border-green-500/50 px-3 py-1 text-[10px] font-bold text-green-400 uppercase tracking-wider">
                          <CheckCircle2 className="h-3 w-3" />
                          Production
                        </div>
                      )}
                      {w.openSource && (
                        <div className="flex items-center gap-1 rounded-full bg-gray-500/20 border border-gray-500/50 px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          <GitFork className="h-3 w-3" />
                          Open Source
                        </div>
                      )}
                    </div>

                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand shadow-md mb-5">
                      <w.icon className="h-5 w-5 text-[#0a0e1a]" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
                      {w.tag}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug">
                      {w.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {w.body}
                    </p>
                    <div className="mt-5 space-y-1.5">
                      {w.outcomes.map((o) => (
                        <div
                          key={o}
                          className="flex items-start gap-2 text-xs text-foreground/75"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--cyan-glow)]" />
                          {o}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {w.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 flex gap-2">
                      {w.githubUrl && (
                        <a
                          href={w.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-[#06B6D4] hover:text-[#06B6D4]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          View Code
                        </a>
                      )}
                      {w.caseStudy && (
                        <button
                          onClick={() => setShowCaseStudy(!showCaseStudy)}
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-[#3B82F6] hover:text-[#3B82F6]"
                        >
                          {showCaseStudy ? "Hide" : "Case Study"}
                          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showCaseStudy ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>

                    {/* Case Study Expansion */}
                    {w.caseStudy && showCaseStudy && (
                      <div className="mt-5 space-y-4 border-t border-border pt-5">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">Problem</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{w.caseStudy.problem}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">Solution</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{w.caseStudy.solution}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">Challenges</h4>
                          <ul className="space-y-1.5">
                            {w.caseStudy.challenges.map((challenge, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                                {challenge}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">Implementation</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{w.caseStudy.implementation}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#06B6D4] mb-2">Results</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{w.caseStudy.results}</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {filtered.length > 6 && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={() => setShowAll((v) => !v)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-7 py-3 text-sm font-semibold text-foreground transition-all hover:border-[#06B6D4] hover:bg-[#06B6D4]/10 hover:text-[#06B6D4]"
                >
                  {showAll
                    ? "Show less"
                    : `Show all ${filtered.length} projects`}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Category highlights */}
        <section className="relative py-16 sm:py-20 overflow-hidden">
          <div aria-hidden className="circuit-bg absolute inset-0 opacity-15" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <div className="reveal text-center max-w-2xl mx-auto mb-12">
              <span className="eyebrow">What I cover</span>
              <h2 className="mt-4 font-display text-3xl font-bold">
                Projects across every layer of the stack.
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[
                {
                  label: "AI Agents",
                  count: WORK.filter((w) => w.category === "AI Agents").length,
                  color: "text-[#3FD3E8]",
                  icon: Bot,
                },
                {
                  label: "ML & Vision",
                  count: WORK.filter((w) => w.category === "ML & Vision")
                    .length,
                  color: "text-[#4B6EF5]",
                  icon: Brain,
                },
                {
                  label: "IoT & Embedded",
                  count: WORK.filter((w) => w.category === "IoT & Embedded")
                    .length,
                  color: "text-[#6C5CE7]",
                  icon: Cpu,
                },
                {
                  label: "Web & Dashboards",
                  count: WORK.filter((w) => w.category === "Web & Dashboards")
                    .length,
                  color: "text-[#3FD3E8]",
                  icon: Code2,
                },
                {
                  label: "Full-Stack Systems",
                  count: WORK.filter((w) => w.category === "Full-Stack Systems")
                    .length,
                  color: "text-[#4B6EF5]",
                  icon: BarChart3,
                },
              ].map((cat, i) => (
                <div
                  key={cat.label}
                  className="reveal glass-card rounded-2xl p-6 text-center transition-all hover:border-[#3B82F6]/50 cursor-pointer"
                  style={{ transitionDelay: `${i * 60}ms` }}
                  onClick={() => {
                    setActive(cat.label);
                    setShowAll(false);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                >
                  <cat.icon className={`mx-auto h-8 w-8 ${cat.color} mb-3`} />
                  <p className="font-display text-2xl font-black text-gradient">
                    {cat.count}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {cat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
            <div className="reveal rounded-3xl border border-border bg-gradient-to-br from-[#3FD3E8]/[0.05] to-[#6C5CE7]/[0.05] p-12">
              <ExternalLink className="mx-auto h-10 w-10 text-[#06B6D4] mb-5" />
              <h2 className="font-display text-3xl font-bold">
                Have a unique project?
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                I take on complex builds that don't fit a template. Describe
                your challenge and I'll tell you how I'd approach it.
              </p>
              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-4 text-base font-bold text-[#0a0e1a] transition-all hover:scale-105"
              >
                Tell me your project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </div>
  );
}

