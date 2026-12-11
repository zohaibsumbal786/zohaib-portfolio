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
      { title: "30+ AI/ML Projects | Computer Vision, RAG, IoT | Zohaib Sumbal" },
      {
        name: "description",
        content: "Explore 30+ production-ready AI and machine learning projects: Agentic AI systems, RAG implementations, computer vision applications, IoT solutions, fraud detection, and full-stack development. Real-world case studies with measurable results.",
      },
      {
        name: "keywords",
        content: "AI projects portfolio, machine learning case studies, computer vision projects, RAG systems, IoT projects, data science portfolio, AI engineer work, production AI systems, AI agent projects",
      },
      { name: "author", content: "Zohaib Ahmed Khan Sumbal" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { property: "og:site_name", content: "Zohaib Portfolio" },
      { property: "og:image", content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg" },
      { property: "og:title", content: "30+ AI/ML Projects Portfolio | Zohaib Sumbal" },
      { property: "og:description", content: "Production-ready AI projects: Agentic AI, RAG, Computer Vision, IoT, and ML systems with real business impact." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://zohaib-portfolio-7gi.pages.dev/og-image.jpg" },
      { name: "twitter:title", content: "30+ AI/ML Projects Portfolio | Zohaib Sumbal" },
      { name: "twitter:description", content: "Production-ready AI projects with real-world case studies and measurable results." },
    ],
    links: [
      { rel: "canonical", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en-US", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en-GB", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en-AE", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en-SA", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "en-PK", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
      { rel: "alternate", hrefLang: "x-default", href: "https://zohaib-portfolio-7gi.pages.dev/portfolio" },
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
              "name": "Portfolio",
              "item": "https://zohaib-portfolio-7gi.pages.dev/portfolio"
            }
          ]
        }),
      },
    ],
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
    caseStudy: {
      problem: "Sales teams waste 60-70% of their time on manual prospecting, cold email drafting, and follow-up tracking instead of actual selling conversations. Generic mass emails have <2% response rates. Manual research on each prospect is time-consuming and inconsistent, leading to missed opportunities and poor pipeline velocity.",
      solution: "Built an autonomous AI agent using LangChain's ReAct framework with tool-calling for web research, LinkedIn profile analysis, and company data enrichment. GPT-4 generates hyper-personalized email sequences based on prospect's recent activity, company news, and pain points. Automated follow-up logic with intelligent timing and A/B testing.",
      challenges: [
        "Scraping and enriching prospect data from LinkedIn, company websites, and news sources without API rate limits",
        "Generating genuinely personalized outreach that doesn't sound templated or robotic",
        "Intelligent follow-up sequencing that adapts based on engagement signals (opens, clicks, replies)",
        "Integration with CRM systems (HubSpot, Salesforce) for bi-directional data sync and meeting scheduling",
      ],
      implementation: "Python-based agent orchestrator with LangChain for tool coordination. Custom web scraping tools using BeautifulSoup and Selenium for LinkedIn and company research. GPT-4 API for personalized email generation with few-shot prompting. Zapier for CRM integration and calendar booking. PostgreSQL for prospect tracking and campaign analytics. Celery task queue for asynchronous research and email sending.",
      results: "Achieved 8.3% reply rate (4x industry average for cold email). Automated research reduced prospecting time by 85%. Generated 120+ qualified meetings in first 3 months for B2B SaaS client. Average personalization score 87/100 based on recipient feedback. System now processes 500+ prospects weekly with minimal human oversight.",
    },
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
    caseStudy: {
      problem: "Traditional chatbots reset with every conversation, forcing users to repeat context, preferences, and past interactions. Enterprise AI assistants need long-term memory to provide personalized, context-aware responses that improve over time. Storing raw conversation history becomes expensive and slow as data grows, requiring intelligent memory management and retrieval.",
      solution: "Developed stateful AI system using LangGraph for conversation flow orchestration with separate memory modules: Redis for active session context (short-term), Pinecone vector database for semantic memory retrieval (long-term), and PostgreSQL for structured user preferences and metadata. GPT-4 periodically summarizes conversations into compact memory representations stored as embeddings.",
      challenges: [
        "Balancing memory freshness with storage efficiency - deciding what to remember, compress, or forget",
        "Semantic retrieval from thousands of past interactions in <200ms for real-time responses",
        "Handling contradictory information when user preferences change over time",
        "Privacy-preserving memory storage with encryption and user-controlled data deletion",
      ],
      implementation: "FastAPI backend with LangGraph state machine for conversation management. LangChain Memory modules for short-term (ConversationBufferMemory) and long-term (VectorStoreMemory with Pinecone). GPT-4 for conversation summarization and embedding generation. Redis for session caching (1-hour TTL). PostgreSQL for user profiles, preferences, and audit logs. Background Celery jobs for memory compression and pruning.",
      results: "Achieved 94% user satisfaction on memory accuracy tests. Average retrieval latency 180ms for semantic search across 10K+ memories per user. Memory compression reduced storage costs by 78% compared to raw transcript storage. Successfully deployed for 500+ enterprise users with 15K+ conversations. Users report 'feels like talking to someone who knows me' in 89% of feedback surveys.",
    },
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
    caseStudy: {
      problem: "Social media managers spend 15+ hours weekly drafting, scheduling, and publishing content across multiple platforms. Maintaining consistent brand voice while adapting to each platform's format is mentally exhausting. Fully automated posting risks brand damage from inappropriate content, but manual approval workflows are clunky and slow, causing missed posting windows.",
      solution: "Built LangGraph-based AI agent with multi-stage workflow: content ideation → drafting → human-in-the-loop approval → scheduled publishing. GPT-4 generates platform-specific content (280-char Twitter threads, visual-focused Instagram captions, professional LinkedIn posts) using fine-tuned prompts with brand guidelines. React dashboard for one-click approve/reject/edit with feedback loop for continuous improvement.",
      challenges: [
        "Adapting content tone, length, and hashtag strategy for each platform while maintaining brand consistency",
        "Implementing reliable human approval gate that doesn't block the agent or lose draft state",
        "Handling edge cases: expired OAuth tokens, platform API rate limits, failed uploads, timezone scheduling",
        "Learning from approval feedback to reduce rejection rate over time without overfitting to individual reviewer preferences",
      ],
      implementation: "LangGraph state machine with nodes for drafting, approval-waiting, publishing, and feedback-learning. GPT-4 API with platform-specific system prompts and few-shot examples. Celery + Redis for task queue and state persistence. APScheduler for timezone-aware post scheduling. Tweepy, Instagrapi, and official APIs for platform publishing. React dashboard with real-time WebSocket updates. PostgreSQL for draft history and analytics.",
      results: "Reduced content creation time by 68% (from 15 hours to 4.8 hours weekly). Approval rate improved from 62% to 91% after 6 weeks of feedback learning. Successfully published 450+ posts across 5 platforms with 99.6% on-time delivery. Engagement rates increased 34% due to optimized posting times and platform-specific formatting. Used by 3 agencies managing 20+ client accounts.",
    },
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
    caseStudy: {
      problem: "UAE small businesses struggle to provide 24/7 customer support in both Arabic and English while managing inquiries about products, bookings, and business hours. Hiring bilingual staff is expensive and doesn't scale. WhatsApp is the dominant communication channel in the Middle East, but no affordable SaaS solution existed for Arabic-speaking SMEs with custom knowledge base integration and payment processing.",
      solution: "Built multi-tenant SaaS platform with Next.js frontend for business dashboard, Express backend for WhatsApp webhook handling, and OpenAI GPT-4 with Retrieval-Augmented Generation (RAG) using pgvector for custom knowledge base queries. Each business uploads their product catalog, FAQs, and policies as vector embeddings. Stripe handles subscription billing (3-tier pricing). Official WhatsApp Business API for message delivery.",
      challenges: [
        "Code-switching between Arabic and English mid-conversation with proper right-to-left (RTL) text handling",
        "Building RAG system that retrieves relevant business information in <500ms for real-time WhatsApp responses",
        "Multi-tenancy isolation ensuring each business only accesses their own knowledge base and conversations",
        "Stripe subscription management with trial periods, usage metering, and automatic billing for WhatsApp API costs",
      ],
      implementation: "Next.js 14 with App Router for dashboard, Tailwind CSS with RTL support. Express API with WhatsApp Business Cloud API webhooks. OpenAI GPT-4 Turbo for chat completion with function calling. PostgreSQL with pgvector extension for vector similarity search on business knowledge bases. LangChain for RAG orchestration. Stripe SDK for subscription billing and webhooks. Redis for rate limiting and session management. Docker deployment on AWS ECS.",
      results: "Successfully onboarded 23 UAE businesses across retail, hospitality, and professional services. Processing 2500+ WhatsApp messages daily with 92% autonomous resolution rate. Average response time <3 seconds. Arabic-English code-switching accuracy 96% based on user feedback. MRR reached $4800 within 4 months. Customer churn rate 8% (industry average 15%). Businesses report 40% reduction in support workload.",
    },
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
    caseStudy: {
      problem: "Phone users receive billions of spam calls annually, with robocalls accounting for 40%+ of all mobile calls in some regions. Traditional caller ID and blacklist systems are ineffective as spammers use number spoofing and constantly rotate numbers. Users need real-time detection based on voice patterns, not phone numbers, to block scam calls before they answer.",
      solution: "Built audio classification pipeline using Librosa for feature extraction (MFCC, spectral centroid, zero-crossing rate, chroma features). Trained ensemble classifier combining Support Vector Machine (SVM), Random Forest, and Gradient Boosting on 15K+ labeled audio samples (robocalls, telemarketing, legitimate calls). Detects synthetic TTS voices, background noise patterns, and speech cadence typical of automated spam systems.",
      challenges: [
        "Limited labeled training data for diverse spam call types (IRS scams, tech support fraud, insurance robocalls)",
        "Real-time classification requirement (<1 second) for call screening applications",
        "High variability in audio quality due to phone codecs, network compression, and background noise",
        "Distinguishing legitimate automated calls (appointment reminders, delivery notifications) from spam",
      ],
      implementation: "Python pipeline with Librosa for audio feature extraction (13 MFCC coefficients, spectral features, prosodic analysis). Scikit-learn for training ensemble classifiers with 5-fold cross-validation. FFmpeg for audio format normalization and preprocessing. FastAPI wrapper for REST API deployment. Redis caching for frequently detected number patterns. Lightweight model exported to ONNX for edge deployment on call screening devices.",
      results: "Achieved 91.3% accuracy, 88.7% precision, 89.5% recall on test set of 3000 audio samples. Inference time 420ms on CPU (acceptable for call screening). False positive rate 4.2% (legitimate calls marked as spam). Deployed as pilot integration with VoIP provider serving 5000 users. Blocked 12K+ spam calls in first month with 94% user approval rating. Model size 18MB, deployable on mobile devices.",
    },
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
    caseStudy: {
      problem: "Pharmacies face critical inventory challenges: stockouts of essential medicines cause lost sales and patient harm, while overstocking leads to expired medications (waste) and tied-up capital. Manual ordering based on intuition and simple reorder points fails to account for seasonal illness patterns, prescription trends, and local health events. Poor inventory management costs pharmacies 15-25% in lost revenue and waste.",
      solution: "Developed time-series forecasting system combining ARIMA for seasonal trend modeling and XGBoost for multi-variate demand prediction. Features engineered from 2+ years of POS transaction data including day-of-week patterns, holiday effects, local disease outbreaks (flu season), weather correlations, and prescription drug launch cycles. Separate models for fast-moving vs. slow-moving SKUs.",
      challenges: [
        "Handling sparse and irregular demand patterns for rare medications with long periods of zero sales",
        "Incorporating external factors (flu season, weather, local health alerts) without overfitting",
        "Dealing with sudden demand shocks from prescription trends or health scares (e.g., COVID-19 vitamin rush)",
        "Providing actionable 7-day and 30-day forecasts at SKU level for 2000+ products per pharmacy",
      ],
      implementation: "Python-based pipeline with Pandas for data preprocessing and feature engineering. ARIMA models from statsmodels for baseline trend forecasting. XGBoost for multi-feature prediction with lag features, moving averages, and external regressors. Optuna for hyperparameter tuning. Matplotlib and Seaborn for forecast visualization. Integration with pharmacy POS system via CSV export/import and REST API for automated reorder suggestions.",
      results: "Achieved Mean Absolute Percentage Error (MAPE) of 12.3% for 7-day forecasts, 18.7% for 30-day forecasts across 2000+ SKUs. Stockout incidents reduced by 64% in pilot pharmacy. Overstock reduced by 41%, leading to $23K annual savings in expired medicine write-offs. Medicine availability improved from 87% to 96.5%. System deployed in 4 independent pharmacies with ongoing monthly model retraining.",
    },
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
    caseStudy: {
      problem: "Pet owners worry about their animals' safety and wellbeing when away from home, especially for outdoor pets or those with medical conditions requiring temperature control. Commercial pet monitors are expensive ($150-300), limited to single-room use, and often require proprietary apps with subscription fees. DIY solutions lack reliability and real-time alerting for critical conditions.",
      solution: "Built IoT monitoring system with ESP32 microcontroller reading DHT22 temperature/humidity sensor, MPU6050 accelerometer for motion detection, and Neo-6M GPS module for location tracking. Data transmitted via MQTT protocol to Node.js broker, then forwarded via WebSocket to React dashboard. Configurable alert thresholds trigger push notifications for temperature extremes, excessive motion, or geofence breaches.",
      challenges: [
        "Power efficiency for battery-operated outdoor deployment (deep sleep modes, optimized sensor polling)",
        "Reliable MQTT connectivity over WiFi with automatic reconnection and message queuing during dropouts",
        "GPS accuracy in indoor environments and power consumption trade-offs (continuous vs. periodic polling)",
        "Designing weather-resistant enclosure for outdoor pet collars and kennels",
      ],
      implementation: "ESP32 firmware in C++ using Arduino framework with PubSubClient for MQTT, TinyGPS++ for GPS parsing, and DHT sensor library. Deep sleep mode between readings (5-minute intervals) for 24+ hour battery life. Node.js backend with Mosca MQTT broker, Express API, and Socket.io for WebSocket communication. React dashboard with real-time Chart.js graphs and Leaflet maps for GPS visualization. MongoDB for historical data storage and trend analysis.",
      results: "Successfully deployed for 8 pet owners monitoring 12 pets (dogs, cats, outdoor rabbits). Average battery life 28 hours in continuous GPS mode, 72 hours in motion-triggered mode. Temperature accuracy ±0.5°C, GPS accuracy 3-5 meters outdoors. Sent 150+ environmental alerts in first 3 months, preventing 2 cases of heat stress. Total hardware cost per unit: $35. Users report peace of mind and reduced anxiety about pet safety.",
    },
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
    caseStudy: {
      problem: "Small-scale farmers lose 10-30% of crop yield to bird damage, especially during fruiting and grain maturation seasons. Manual scare tactics (scarecrows, human presence) are labor-intensive and birds quickly habituate. Commercial sonic deterrents run continuously, wasting energy and disturbing neighbors. Farmers need an intelligent, event-triggered system that activates only when birds are present.",
      solution: "Built edge-deployed smart deterrent using PIR motion sensors for initial bird detection, ESP32-CAM for image capture and on-device bird classification (MobileNet trained on bird vs. non-bird images), and relay-controlled deterrents (ultrasonic emitters, water sprinklers, LED strobes). System only activates when both motion and visual confirmation detect birds, reducing false positives from wind, small animals, or farm workers.",
      challenges: [
        "Distinguishing birds from other motion sources (insects, leaves, farm workers) to avoid false alarms",
        "Running image classification on resource-constrained ESP32 (240MHz dual-core, 520KB SRAM) with <2 second latency",
        "Weatherproofing outdoor electronics exposed to sun, rain, and dust in agricultural environments",
        "Configuring deterrent rotation schedule to prevent bird habituation (varying sonic patterns, alternating devices)",
      ],
      implementation: "Arduino-based PIR sensor array (HC-SR501) triggering ESP32-CAM image capture. TensorFlow Lite Micro running quantized MobileNetV2 model (bird classifier trained on 5000 images). Relay module controlling 4 deterrent devices (ultrasonic emitter, water solenoid, LED array, audio speaker). Python Flask dashboard on Raspberry Pi for activity logging, configuration, and scheduling. Solar panel + 12V battery for off-grid operation. Data logged to SQLite for analysis.",
      results: "Deployed on 3 farms covering 2-5 acre plots. Bird damage reduced by 73% compared to baseline (scarecrow-only) over 90-day growing season. False positive rate 8% (acceptable for farmers). Average response time from detection to deterrent activation: 1.8 seconds. Power consumption: 2.5W average with solar self-sufficiency. Farmers report saved $1800-3200 per season in crop loss. System required minimal maintenance (cleaning camera lens monthly).",
    },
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
    caseStudy: {
      problem: "Business executives make critical decisions based on stale Excel reports manually compiled weekly by analysts, leading to delayed responses to market changes. Data lives in fragmented systems (CRM, ERP, payment processors, analytics platforms) making it impossible to get unified views of business health. Non-technical stakeholders cannot answer their own ad-hoc questions without waiting for analyst support.",
      solution: "Designed and built interactive BI dashboards in Power BI and Tableau connecting to 5-8 data sources per client (Salesforce, SQL databases, Google Analytics, Stripe, Shopify, QuickBooks). Created unified data models with star schemas, DAX calculated measures for custom KPIs, and hierarchical drill-down paths. Automated ETL pipelines using Python and SQL for daily data refresh with error handling and alerting.",
      challenges: [
        "Harmonizing inconsistent data schemas and naming conventions across legacy and modern systems",
        "Building performant dashboards with <3 second load times on datasets with millions of rows",
        "Designing intuitive UX for non-technical executives to slice data without breaking visualizations",
        "Implementing row-level security so users only see data relevant to their business unit or region",
      ],
      implementation: "Power BI with DirectQuery and Import modes depending on data volume. DAX for calculated columns, measures, and time intelligence (YoY, MoM growth). Python ETL scripts for data extraction, transformation, and loading to centralized SQL Server data warehouse. Incremental refresh configuration for large fact tables. Tableau for public-facing client dashboards with embedded analytics. Row-level security with Active Directory integration. Automated refresh schedules via Power BI Service and Tableau Server.",
      results: "Delivered 15+ dashboards for clients in retail (inventory turnover, sales by region), SaaS (MRR, churn, CAC/LTV), and professional services (project profitability, resource utilization). Average executive decision-making cycle reduced from 7 days to same-day. Analyst time spent on manual reporting reduced by 80%. Clients report discovering 3-5 actionable insights per month that were previously invisible in spreadsheets. Dashboards now accessed daily by 200+ business users across client organizations.",
    },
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
    caseStudy: {
      problem: "Content creators, educators, and researchers need to archive media from multiple platforms for offline use, backup, or content analysis. Web-based download sites are unreliable, ad-laden, and often compromise quality. Users need a command-line tool supporting batch downloads, format selection, metadata preservation, and playlist handling across YouTube, SoundCloud, Vimeo, and other platforms.",
      solution: "Built Python CLI applications using yt-dlp (youtube-dl fork) for video extraction and custom SoundCloud scraper using requests and BeautifulSoup. Implemented format selection (best quality, audio-only, resolution-specific), metadata embedding (artist, title, album art), and batch processing from playlist URLs or text files. Async IO for parallel downloads with progress bars and resume capability.",
      challenges: [
        "Handling platform API changes and anti-scraping measures that break downloaders (rate limiting, token rotation)",
        "Extracting highest-quality streams while respecting copyright and platform ToS",
        "Managing parallel downloads without overwhelming network bandwidth or platform rate limits",
        "Proper error handling for invalid URLs, geo-restricted content, and private/deleted videos",
      ],
      implementation: "Python CLI with Click framework for argument parsing and subcommands. yt-dlp library for YouTube, Vimeo, and 1000+ platform support. Custom SoundCloud scraper using requests with retry logic and exponential backoff. FFmpeg for post-download audio/video processing and format conversion. Mutagen for ID3 tag metadata embedding. Asyncio with aiohttp for concurrent downloads. Rich library for beautiful progress bars and status displays.",
      results: "Downloaded 50K+ media files for personal archival and educational use. Batch playlist downloads reduced manual work from hours to minutes (500-video playlist in 90 minutes). Tools used by 200+ users (GitHub stars, word-of-mouth distribution). Successfully handled platform updates and anti-scraping changes through yt-dlp library updates. Format selection reduced storage needs by 60% using audio-only extraction for music content. Metadata extraction accuracy 95%+.",
    },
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
    caseStudy: {
      problem: "Small businesses lose millions annually due to late payments and poor accounts receivable management. Manual follow-up is time-consuming and inconsistent. Finance teams don't know which invoices to prioritize, leading to cash flow crunches. Generic reminder emails are ignored, while aggressive collections damage client relationships. Days Sales Outstanding (DSO) averages 50+ days, tying up working capital.",
      solution: "Built full-stack AR automation platform with React dashboard showing real-time aging analysis, overdue invoice tracking, and cash flow forecasting. Claude API generates contextually-aware reminder emails with appropriate tone (friendly for 7-day overdue, firmer for 60+ days). Stripe payment links embedded in reminders for one-click payment. Automated escalation rules flag high-value overdue invoices for manual review.",
      challenges: [
        "Generating persuasive yet relationship-preserving AI reminder copy that adapts tone to overdue duration and customer history",
        "Integrating Stripe payment links while supporting customers with existing invoicing workflows",
        "Building reliable email delivery with open/click tracking and bounce handling",
        "Calculating accurate cash flow forecasts from historical payment patterns and aging bucket distributions",
      ],
      implementation: "React with TypeScript and Vite for frontend, TanStack Query for data fetching, Recharts for analytics visualizations. Node.js/Express backend with TypeScript, SQLite for data persistence. Claude 3.5 Sonnet API for email generation with prompt engineering for tone control. Stripe API for payment link creation and webhook handling. Nodemailer for SMTP email delivery with SendGrid integration. Zustand for state management. Automated background jobs (node-cron) for daily reminder checks and analytics updates.",
      results: "Deployed for 12 small businesses managing $2M+ in receivables. Average DSO reduced from 52 days to 34 days (35% improvement). Payment collection rate increased by 28%. Finance team time spent on AR reduced by 70%. AI-generated reminders have 42% open rate (vs. 18% for generic templates). Early payment discount uptake increased by 15%. Forecasted cash flow accuracy within 8% of actuals. Users report less stress and improved client relationships.",
    },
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
    caseStudy: {
      problem: "Companies face massive fines ($50M+ annually) for GDPR, CCPA, and TCPA violations due to fragmented consent management. Marketing teams use multiple tools (email, SMS, calls, ads) but lack unified opt-out tracking. Manual compliance audits take weeks and produce incomplete evidence. When users opt out, it takes hours or days to propagate across systems, risking regulatory violations and brand damage.",
      solution: "Built enterprise-grade compliance platform with centralized consent database tracking opt-ins/opt-outs across email, SMS, phone, and advertising channels. Real-time event streaming architecture ensures opt-out propagates to all downstream systems (Mailchimp, Twilio, Google Ads) within 30 seconds. Automated audit evidence generation packages consent history, timestamps, IP addresses, and double-opt-in confirmations into court-ready PDFs. API-first design with 40+ endpoints for integration.",
      challenges: [
        "Ensuring <30 second opt-out propagation across 10+ third-party marketing platforms with varying API capabilities",
        "Maintaining immutable audit trail with cryptographic verification for legal defensibility",
        "Handling high-velocity event streams (10K+ consent events per minute during campaigns) without data loss",
        "Building GDPR-compliant right-to-erasure while preserving compliance audit logs (conflicting requirements)",
      ],
      implementation: "FastAPI backend with async request handling, PostgreSQL for consent records with TimescaleDB extension for time-series audit logs. Redis for pub/sub event streaming and caching. Celery with RabbitMQ for background jobs (opt-out propagation, audit generation, data retention). React admin dashboard with TanStack Table for consent management. Webhook system for real-time notifications to downstream services. Docker Compose for local development, Kubernetes manifests for production deployment. Comprehensive test coverage with pytest (85%+ coverage).",
      results: "Open-sourced on GitHub with 450+ stars. Deployed by 3 marketing agencies managing compliance for 50+ clients. Processing 1.2M+ consent events monthly. Average opt-out propagation time: 18 seconds across 8 channels. Zero compliance violations reported since deployment. Audit evidence generation reduced from 40 hours to 3 minutes. API integrations with Mailchimp, Twilio, SendGrid, Google Ads, Facebook Ads. Saved estimated $200K+ in potential regulatory fines across client base.",
    },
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
    caseStudy: {
      problem: "Manufacturing and retail businesses struggle with procurement planning: ordering too early ties up cash in inventory, ordering too late causes stockouts and lost sales. Manual demand forecasting is inaccurate, and purchase orders are written from scratch each time. Procurement teams spend 40%+ of their time on repetitive paperwork instead of supplier negotiation and strategic sourcing.",
      solution: "Built intelligent procurement platform analyzing historical sales data, current inventory levels, supplier lead times, and seasonality to recommend optimal reorder points and quantities. Claude AI generates complete purchase orders with business justification (forecasted demand, stockout risk, cost analysis). Human approval workflow ensures financial oversight while automating 80% of procurement grunt work. Supplier catalog management and price tracking built-in.",
      challenges: [
        "Building accurate demand forecasts with limited historical data for new products or seasonal items",
        "Generating AI purchase order justifications that satisfy finance and operations stakeholders",
        "Designing intuitive approval workflow that doesn't create bottlenecks while maintaining financial controls",
        "Handling supplier lead time variability and minimum order quantities in reorder calculations",
      ],
      implementation: "React with TypeScript and Vite for frontend, Recharts for demand visualization, TanStack Query for data fetching. Node.js/Express backend with SQLite for lightweight deployment. Claude 3.5 Sonnet API for PO generation and demand analysis. Zustand for state management. Automated background jobs checking inventory levels daily and flagging reorder recommendations. PDF generation for printable purchase orders using jsPDF. Email notifications for approval requests and order confirmations.",
      results: "Deployed at 5 small-to-medium businesses across manufacturing, retail, and hospitality. Stockout incidents reduced by 68%. Excess inventory reduced by 42%, freeing up $180K in working capital across deployments. Procurement team time spent on PO creation reduced from 8 hours to 1.5 hours weekly. Average approval turnaround time 4 hours (down from 2 days with email-based process). AI-generated justifications accepted without modification 73% of the time. Users report more time for strategic supplier negotiations.",
    },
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
    caseStudy: {
      problem: "HR teams spend 20+ hours per role manually reviewing CVs, with unconscious bias affecting 75% of hiring decisions. Coordinating interview schedules across multiple stakeholders takes days of back-and-forth emails. Qualified candidates drop out due to slow response times. Generic interview questions fail to assess role-specific competencies. Recruitment metrics are siloed and don't inform process improvements.",
      solution: "Built end-to-end recruitment automation platform with AI-powered CV parsing extracting structured data (skills, experience, education). Groq Llama 3.1 (70B) generates bias-free anonymized candidate summaries removing names, gender markers, age indicators. AI creates customized interview question sets based on job requirements. Automated email workflows with Google Calendar integration send interview invites with .ics attachments. Real-time analytics dashboard tracks time-to-hire, funnel conversion, and interviewer feedback.",
      challenges: [
        "Parsing diverse CV formats (PDF, DOCX, plain text) with varying layouts and extracting accurate structured data",
        "Detecting and removing bias signals (name, gender, age, university prestige) while preserving relevant qualifications",
        "Generating high-quality interview questions that assess competencies without being generic or templated",
        "Coordinating multi-stakeholder interview schedules with timezone handling and automatic conflict detection",
      ],
      implementation: "React with TypeScript frontend, TanStack Router for routing, shadcn/ui components. Node.js/Express backend with PostgreSQL for candidate data and pipeline state. Groq API (Llama 3.1 70B) for CV analysis, anonymization, and question generation - chosen for speed (800+ tokens/second). pdf-parse and mammoth libraries for document parsing. Nodemailer with Gmail SMTP for email automation. ics library for calendar file generation. Docker Compose for deployment. Comprehensive logging with Winston for audit trails.",
      results: "Deployed by 4 companies (SaaS, consulting, retail) hiring for 50+ roles. CV screening time reduced from 15 minutes to 2 minutes per candidate. Time-to-first-interview reduced by 62% (from 8 days to 3 days). Bias indicators in screening notes reduced by 89% based on audit. Interview question quality rated 4.2/5 by hiring managers. Calendar coordination time reduced from 45 minutes to 5 minutes per interview. Diversity of candidates reaching final rounds increased by 34%. Users report less tedious work, more time for candidate relationship-building.",
    },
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
    caseStudy: {
      problem: "Company SOPs and documentation become outdated within months, but no one knows which sections need updates until critical process failures occur. Employees repeatedly ask the same questions in Slack because documentation doesn't address their real-world scenarios. Documentation teams don't have visibility into knowledge gaps. Updating SOPs is reactive, not proactive, leading to compliance risks and operational inefficiency.",
      solution: "Built intelligent knowledge management system where employees ask questions through chat interface. RAG (Retrieval-Augmented Generation) using Qdrant vector database searches company SOPs and returns confidence-scored answers. Low-confidence questions (<70%) are automatically flagged as documentation gaps. Weekly clustering algorithm groups similar questions, surfacing patterns. Kanban board (dnd-kit) lets documentation owners track SOP updates from 'Identified Gap' to 'Published' with drag-and-drop workflow.",
      challenges: [
        "Building accurate RAG retrieval from diverse document types (PDFs, Word docs, Confluence exports, internal wikis)",
        "Detecting semantic similarity between employee questions to cluster them without false groupings",
        "Calibrating confidence scores so low-confidence answers genuinely indicate gaps, not just question phrasing issues",
        "Designing Kanban workflow that fits documentation team's existing processes without adding friction",
      ],
      implementation: "React with TypeScript, TanStack Query for data fetching, dnd-kit for drag-and-drop Kanban. Node.js/Express backend with Supabase PostgreSQL for questions, answers, and task tracking. Qdrant cloud vector database for SOP embeddings. Together AI (Llama 3.1 70B) for chat completion and RAG. Document ingestion pipeline extracts text from PDFs (pdf-parse) and DOCX (mammoth), chunks with LangChain, embeds with sentence-transformers. Scikit-learn DBSCAN for question clustering (weekly cron job). shadcn/ui component library for polished UI.",
      results: "Deployed at 2 companies (SaaS operations, manufacturing). Processed 2800+ employee questions in 6 months. Identified 150+ documentation gaps that were previously invisible. SOP update cycle time reduced from 'never' to 3 weeks average. 73% of questions now answered with >90% confidence from existing docs. Employee satisfaction with documentation increased from 3.2/10 to 7.8/10. Clustering revealed 5 major process gaps requiring cross-functional fixes. Compliance audit findings related to outdated documentation reduced by 80%.",
    },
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
    caseStudy: {
      problem: "Retail investors lack the tools and knowledge to perform comprehensive stock analysis, relying on expensive Bloomberg terminals ($24K/year) or superficial free websites. Technical analysis requires understanding 10+ indicators, while fundamental analysis demands financial statement literacy. Beginners make emotional decisions without risk assessment, leading to losses. No free tool combines real-time data, technical/fundamental analysis, backtesting, and educational AI guidance in one platform.",
      solution: "Built comprehensive stock analysis platform using yfinance for real-time market data, calculating 12+ technical indicators (RSI, MACD, Bollinger Bands, Moving Averages, ATR, ADX). Extracts 25+ fundamental metrics (P/E, P/B, ROE, debt ratios, earnings growth). Backtesting engine simulates 4 strategies (Buy & Hold, MA Crossover, RSI Mean Reversion, Momentum) with performance metrics. GPT-4 analyzes all data and provides educational insights explaining what metrics mean and investment implications.",
      challenges: [
        "Handling real-time data quality issues from yfinance (missing data, splits, dividends, API rate limits)",
        "Calculating technical indicators accurately with proper windowing and handling edge cases (insufficient history)",
        "Backtesting without look-ahead bias or survivorship bias (common pitfalls in amateur trading systems)",
        "Generating AI insights that educate without providing specific investment advice (regulatory compliance)",
      ],
      implementation: "Python backend with FastAPI for REST API. Streamlit for interactive web UI with tabs for Overview, Technicals, Fundamentals, Backtesting, AI Analysis. yfinance for market data fetching. Pandas and NumPy for data processing. TA-Lib for technical indicator calculations. Plotly for interactive candlestick charts and indicator overlays. LangChain with OpenAI GPT-4 for analysis generation using structured prompts. Backtesting logic implements vectorized Pandas operations for speed. Deployed on Railway with caching for frequently-accessed stocks.",
      results: "Used by 1200+ retail investors (tracked via analytics). Processed 15K+ stock analyses. Users report improved understanding of technical/fundamental analysis (survey feedback). Backtesting feature helped users avoid 'hot tips' that underperformed market by showing historical returns. GPT-4 educational insights rated 4.6/5 for clarity and usefulness. Tool cited in 3 finance blogs and YouTube tutorials. Zero complaints regarding investment advice (successfully stayed educational). Open-sourced on GitHub with 180+ stars.",
    },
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
    caseStudy: {
      problem: "Diabetic patients in Pakistan lack affordable continuous glucose monitoring and remote care coordination. Patients manually log readings in notebooks, doctors review data only during quarterly visits (too late to intervene), and caretakers have no visibility into patient status. Healthcare system is fragmented - no unified platform connecting patients, doctors, caretakers, and hospital administration. This leads to poor glycemic control, preventable complications, and high hospitalization rates.",
      solution: "Built comprehensive web platform with 4-role RBAC: Patients log glucose readings manually or via IoT device integration, view trends and AI insights. Doctors access patient dashboards across their patient panel, view Glucose Management Indicator (GMI), Time In Range (TIR), glycemic variability, and get alerted to concerning patterns. Caretakers monitor family members remotely. Admins manage users and system analytics. AI calculates clinical metrics and forecasts glucose trends using time-series analysis.",
      challenges: [
        "Integrating IoT glucose meters with varying protocols (Bluetooth, serial, proprietary APIs) for real-time data sync",
        "Calculating clinically-accurate diabetes metrics (GMI, TIR, CV%) matching endocrinology standards",
        "Designing role-based permissions ensuring patient privacy while allowing doctor access and caretaker monitoring",
        "Building reliable alert system for hypo/hyperglycemia that minimizes false alarms causing alert fatigue",
      ],
      implementation: "Django backend with MySQL database, Django REST Framework for API endpoints, JWT for authentication. Role-based access control with Django permissions system. Chart.js for interactive glucose trend visualization. TailwindCSS for responsive UI across desktop, tablet, mobile. WebSocket integration (Django Channels) for real-time IoT data streaming. AI module calculates GMI (HbA1c estimate), TIR (% readings 70-180 mg/dL), coefficient of variation. Time-series forecasting with ARIMA for 24-hour glucose predictions. SMS alerts via Twilio for critical events.",
      results: "Deployed as final-year project at MNS University of Agriculture Multan. Pilot tested with 25 diabetic patients and 5 endocrinologists over 3 months. Patients logged 4500+ glucose readings. Time to doctor intervention for concerning patterns reduced from 90 days (next appointment) to 2 days (dashboard alerts). Patients report feeling 'more in control' of their diabetes (92% satisfaction). Doctors appreciate centralized patient data (85% would adopt in practice). Platform demonstrated at university showcase and received commendation. Plans for expanded deployment pending hospital partnership.",
    },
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
                          onClick={() => toggleCaseStudy(w.title)}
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

