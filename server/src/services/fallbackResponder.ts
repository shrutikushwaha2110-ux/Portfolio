import { portfolioKnowledge } from "../data/portfolioKnowledge.js";

// Keyword-based fallback used when ANTHROPIC_API_KEY is not configured,
// so the chat widget still gives useful answers without the AI backend.

interface Rule {
  keywords: string[];
  answer: () => string;
}

const k = portfolioKnowledge;

const rules: Rule[] = [
  {
    keywords: ["battery", "voltage", "anomaly", "telemetry"],
    answer: () => {
      const p = k.projects.find((pr) => pr.name.includes("Battery"))!;
      return `${p.summary}\n\nRepo: ${p.repo}`;
    },
  },
  {
    keywords: ["campusconnect", "campus connect", "clubs", "events platform"],
    answer: () => {
      const p = k.projects.find((pr) => pr.name.includes("CampusConnect"))!;
      return `${p.summary}\n\nRepo: ${p.repo}`;
    },
  },
  {
    keywords: ["faq", "rag", "samagama", "retrieval"],
    answer: () => {
      const p = k.projects.find((pr) => pr.name.includes("Samagama"))!;
      return `${p.summary}\n\nRepo: ${p.repo}`;
    },
  },
  ...[
    ["TruthLens", "truth lens", "shorts", "deepfake"],
    ["Reading Faces", "cnn", "fer-2013", "expression", "mobilenet"],
    ["KYC Pause", "kyc", "sms", "naive bayes"],
  ].map(([name, ...aliases]) => ({
    keywords: [name.toLowerCase(), ...aliases],
    answer: () => {
      const project = k.projects.find(p => p.name === name)!;
      return project.summary + "\n\n" + project.repo;
    },
  })),
  {
    keywords: ["project", "projects", "built", "portfolio"],
    answer: () =>
      `Shruti has built ${k.projects.length} main projects: ${k.projects
        .map((p) => p.name)
        .join(", ")}. Ask me about any one of them by name for details.`,
  },
  {
    keywords: ["technology", "technologies", "tech stack", "language", "skills", "tools", "tech", "stack"],
    answer: () =>
      `Shruti works with: Programming — ${k.skills.programming.join(", ")}. Frontend — ${k.skills.frontend.join(
        ", "
      )}. Backend — ${k.skills.backend.join(", ")}. Databases/AI — ${k.skills.databases_ai.join(
        ", "
      )}. Tools — ${k.skills.tools.join(", ")}.`,
  },
  {
    keywords: ["experience", "hackathon", "role", "achievement", "competition"],
    answer: () => k.experience.map((e) => `${e.role}: ${e.details}`).join("\n\n"),
  },
  {
    keywords: ["intern", "internship", "internships", "available", "availability", "hire", "job"],
    answer: () =>
      `Yes — ${k.profile.availability.toLowerCase()} Best way to reach out is email: ${k.contact.email}.`,
  },
  {
    keywords: ["contact", "email", "phone", "reach", "connect"],
    answer: () =>
      `You can reach Shruti at ${k.contact.email} or ${k.contact.phone}. GitHub: ${k.contact.github}`,
  },
  {
    keywords: ["education", "college", "university", "degree", "study", "atria"],
    answer: () => `${k.profile.education} She's based in ${k.profile.location}.`,
  },
  {
    keywords: ["who is shruti", "about shruti", "who are you", "tell me about her"],
    answer: () => k.profile.bio,
  },
];

export function getFallbackReply(message: string): string {
  const lower = message.toLowerCase();
  for (const rule of rules) {
    if (rule.keywords.some((kw) => (" " + lower.replace(/[^a-z0-9-]+/g, " ") + " ").includes(" " + kw + " "))) {
      return rule.answer();
    }
  }
  return `I can help with Shruti’s projects, skills, experience and availability. Try “What is TruthLens?” or reach her at ${k.contact.email}.`;
}
