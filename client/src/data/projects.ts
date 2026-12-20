export type ProjectSize = "featured" | "large" | "medium" | "small";

export interface Project {
  id: string;
  name: string;
  category: string;
  oneLiner: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  /** Path under /public to a real screenshot of the running project (preferred
   *  over the illustrative SVG fallback when present). */
  image?: string;
  size: ProjectSize;
  accent: "lime" | "dark" | "cream";
  details: {
    problem: string;
    solution: string;
    contribution: string;
    architecture: string;
    challenges: string;
  };
}

export const projects: Project[] = [
{
  "id": "truthlens",
  "name": "TruthLens",
  "category": "Applied AI · Browser extension",
  "github": "https://github.com/shrutikushwaha2110-ux/TruthLens",
  "tech": [
    "Python",
    "FastAPI",
    "Chrome Extensions",
    "Computer Vision"
  ],
  "oneLiner": "Can you spot an AI-generated Short? TruthLens checks the video as it plays and explains when the evidence is mixed.",
  "description": "A thumbnail can tell a different story from the video behind it. Compression also makes detection harder. TruthLens samples frames from YouTube Shorts and shows a verdict alongside the video.",
  "size": "featured",
  "accent": "dark",
  "details": {
    "problem": "A thumbnail can tell a different story from the video behind it. Compression also makes detection harder.",
    "solution": "TruthLens samples frames from YouTube Shorts and shows a verdict alongside the video.",
    "contribution": "The project connects frame analysis to a Chrome extension that explains the signals behind each label.",
    "architecture": "Chrome extension → sampled frames → Python inference service → confidence badge",
    "challenges": "When signals disagree, the badge can say “Unsure”. Confidence is capped at 95% to avoid presenting a prediction as proof."
  },
  "image": "images/projects/truth.jpg"
},
{
  "id": "kyc",
  "name": "KYC Pause",
  "category": "Machine learning · Privacy",
  "github": "https://github.com/shrutikushwaha2110-ux/kyc-pause",
  "tech": [
    "JavaScript",
    "Naive Bayes",
    "NLP"
  ],
  "oneLiner": "Check a suspicious bank SMS without sending the message to a server.",
  "description": "Fake KYC reminders often use the same language as genuine bank messages. A browser classifier highlights the phrases that triggered a warning and suggests a safer next step.",
  "size": "medium",
  "accent": "cream",
  "details": {
    "problem": "Fake KYC reminders often use the same language as genuine bank messages.",
    "solution": "A browser classifier highlights the phrases that triggered a warning and suggests a safer next step.",
    "contribution": "The app combines a small text classifier with explicit rules for requests to share verification codes.",
    "architecture": "Pasted SMS → local classifier → highlighted excerpts → suggested action",
    "challenges": "The model was trained on 40 synthetic examples. Ambiguous messages get an “Unclear” label, and unrelated messages fall outside its scope."
  },
  "image": "images/projects/kyc.jpg",
  "demo": "https://kyc-pause-gamma.vercel.app/"
},
{
  "id": "faces",
  "name": "Reading Faces",
  "category": "Deep learning · Team research",
  "github": "https://github.com/shrutikushwaha2110-ux/Facial-Expression-Recognition-CNN",
  "tech": [
    "Python",
    "CNN",
    "MobileNetV2",
    "FER-2013"
  ],
  "oneLiner": "A custom CNN narrowly beat fine-tuned MobileNetV2 on seven facial expression labels.",
  "description": "Would transfer learning outperform a purpose-built model on low-resolution facial images? Our Atria University team compared both models on FER-2013 using validation accuracy and macro F1.",
  "size": "medium",
  "accent": "dark",
  "details": {
    "problem": "Would transfer learning outperform a purpose-built model on low-resolution facial images?",
    "solution": "Our Atria University team compared both models on FER-2013 using validation accuracy and macro F1.",
    "contribution": "Group 3 at Atria University documented the training experiments and compared the two approaches.",
    "architecture": "FER-2013 → preprocessing → CNN and MobileNetV2 → validation metrics",
    "challenges": "The CNN reached 56.79% validation accuracy and 0.5429 macro F1. MobileNetV2 reached 56.32% and 0.5286. These results describe validation performance only."
  },
  "image": "images/projects/validation.svg"
},
  {
    id: "battery-health",
    image: "images/projects/battery-dashboard.webp",
    name: "Battery Health Monitoring Dashboard",
    category: "Full-Stack · IoT Data",
    oneLiner: "Real-time visibility into battery voltage, temperature and anomalies before they become failures.",
    description:
      "A full-stack monitoring system that ingests live battery telemetry, stores it in a MongoDB time-series collection, and surfaces it as live voltage/temperature graphs with threshold-based anomaly alerts and an auto-refreshing dashboard.",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "React", "Chart.js", "Zustand", "JWT Auth"],
    github: "https://github.com/shrutikushwaha2110-ux/Battery-health-backend",
    size: "large",
    accent: "lime",
    details: {
      problem:
        "Battery packs fail quietly — a voltage drop or a temperature spike is only useful information if someone sees it before the cell degrades. Raw sensor logs don't make that visible in real time.",
      solution:
        "A REST API ingests per-cell telemetry (voltage, temperature, charge cycles) into a MongoDB time-series collection, runs it through a rule-based anomaly detector on every write (low/high voltage, high/low temperature thresholds), and exposes aggregation endpoints that bucket readings into per-minute/per-hour trends. A React dashboard polls the API every 5 seconds and renders live Chart.js graphs, a colour-coded voltage/temperature status table, and a recent-anomalies feed, with JWT-protected routes and a small simulator script for generating realistic demo telemetry.",
      contribution:
        "Designed and built both the Express/MongoDB backend (schema, auth, aggregation pipeline, anomaly rules) and the React frontend (live graphs, status tables, polling/state management with Zustand).",
      architecture:
        "Express + Mongoose backend with a dedicated MongoDB time-series collection for telemetry, JWT authentication middleware, Joi request validation, and a Winston request logger. The frontend is a Create React App project using Chart.js for live graphs and Zustand for client state, polling `/api/telemetry` endpoints on a 5-second interval.",
      challenges:
        "Modelling telemetry as a true time-series collection (rather than a plain document store) so the aggregation pipeline could bucket by time window efficiently, and keeping the anomaly rules simple and inspectable rather than a black box — they're deliberately basic threshold checks, documented as a starting point rather than a finished ML model.",
    },
  },
  {
    id: "campusconnect",
    image: "images/projects/campusconnect.webp",
    name: "CampusConnect",
    category: "Full-Stack · Campus Platform",
    oneLiner: "A role-based events & clubs platform for a university, with three separate dashboards and a tested SQLite backend.",
    description:
      "A multi-role campus platform for events, clubs and units: students browse and register for events and join clubs, club managers run their own club and events, and faculty/admin manage clubs, unit events and accounts — each with its own login, dashboard and permission rules enforced on both the client and the API.",
    tech: ["React 19", "TypeScript", "Vite", "Three.js", "Express", "SQLite", "Vitest"],
    github: "https://github.com/shrutikushwaha2110-ux/CAMPUS-CONNECT",
    size: "medium",
    accent: "dark",
    details: {
      problem:
        "A university's events and clubs need three genuinely different experiences — a student registering for an event, a club manager running their club's announcements, and faculty approving new clubs and accounts — without three separate codebases or a permission model that can be bypassed from the browser.",
      solution:
        "A single React + TypeScript app with role-aware routing (`RequireRole` guards) and a shared library of pure permission/validation functions (`src/lib`) that both the UI and the Express API import, so every rule — seat limits, club membership caps, who can edit what — is checked identically in two places. Data lives in SQLite behind a small Express API; the browser never talks to the database directly and never sees another student's private data. A Three.js hero animation runs on the public home page, lazy-loaded so it doesn't block the rest of the app.",
      contribution:
        "Built end-to-end: the data model and SQLite schema, the shared rules library and its test suite, the three role-specific dashboards, the Express API and session auth, and the Three.js hero scene.",
      architecture:
        "React 19 + Vite 7 + TypeScript frontend using a hash router; Express 5 API with `node:sqlite`, scrypt password hashing and httpOnly session cookies; a shared `lib/` layer of pure functions (seats, memberships, permissions, validation) imported by both browser and server and covered by Vitest; end-to-end scenarios driven with Puppeteer against a real temporary database.",
      challenges:
        "Keeping business rules from leaking into components as one-off checks (a hard-coded role comparison in a page, a seat-count computed inline) instead of the shared `lib` functions — and re-verifying every write server-side, since anything checked only in the browser can be bypassed by calling the API directly.",
    },
  },
  {
    id: "samagama-faq",
    image: "images/projects/samagama-faq.webp",
    name: "Samagama FAQ Portal",
    category: "AI/ML · RAG",
    oneLiner: "An AI-powered FAQ portal that answers programme questions using Retrieval-Augmented Generation over real institutional content.",
    description:
      "A FAQ and Q&A portal built for the Vicharanashala Internship Programme at IIT Ropar, combining a Next.js frontend (search, voice input, a community Q&A flow) with a Python RAG service that chunks and embeds source documents into ChromaDB and answers questions grounded in that content instead of a general-purpose model's guesses.",
    tech: ["Next.js", "TypeScript", "React", "MongoDB", "Python", "FastAPI", "ChromaDB", "Gemini Embeddings"],
    github: "https://github.com/shrutikushwaha2110-ux/c37",
    size: "medium",
    accent: "cream",
    details: {
      problem:
        "Programme participants ask the same practical questions repeatedly (registration, deadlines, requirements), and a support team can't answer everyone instantly — but a plain chatbot without grounding will confidently make things up.",
      solution:
        "Source documents are parsed and split into overlapping, sentence-aware chunks sized for the embedding model's token limit, embedded with Gemini's embedding model, and persisted in a local ChromaDB vector store. A FastAPI service exposes `/query` (embed the question, retrieve the closest chunks, generate a cited answer) and `/search` (retrieval only). The Next.js frontend layers a searchable FAQ page, fuzzy client-side search, a duplicate-question detector on the ask flow, and a community Q&A section with voting and admin review on top of that service.",
      contribution:
        "Restructured the FAQ web app's data layer onto React Query and Zustand, added several of the community and dashboard views, and optimised the RAG API integration between the Next.js app and the Python retrieval service.",
      architecture:
        "Next.js 16 (App Router) + React 19 + TypeScript frontend with MongoDB for FAQ/community data, talking to a separate FastAPI + ChromaDB retrieval service that handles chunking, embedding and grounded answer generation.",
      challenges:
        "Chunking documents so each piece stays under the embedding model's hard token limit without cutting a sentence in half, and keeping retrieval answers grounded in the indexed content rather than letting the model fall back on general knowledge when the retrieved context is thin.",
    },
  },
];
