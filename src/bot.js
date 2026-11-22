// A small rule-based bot. No AI, no API key: it matches the question against
// keyword sets and answers from data.js, so it can never make things up.
import { profile, journey, featured, systems, publications, skills, interests } from "./data.js";

const all = [...featured, ...systems];
const [medspot, survey] = publications;
const list = (arr) => (arr.length > 1 ? `${arr.slice(0, -1).join(", ")} and ${arr.at(-1)}` : arr[0]);

// Each intent: keys (single words match whole words; phrases match as substrings,
// and longer phrases weigh more), and a reply { text, links?, go? }.
const intents = [
  {
    keys: ["hi", "hello", "hey", "salam", "assalam", "yo", "good morning", "good evening"],
    reply: { text: `Salam! I can tell you about ${profile.first}'s research, papers, projects, skills, or how to get in touch.` },
  },
  {
    boost: 3,
    keys: ["who are you", "are you a bot", "are you ai", "are you real", "bot", "chatgpt"],
    reply: { text: "I'm a small bot built into this site. I answer only from what's on this page, so if I don't know something I'll say so." },
  },
  {
    keys: ["who is", "about", "yourself", "introduce", "summary", "background", "rozain"],
    reply: {
      text: `${profile.first} ${profile.last} is an AI researcher and software developer, and a B.Tech student in Information Technology at NIT Srinagar. ${profile.first} works on ${list(interests.slice(0, 3))}, has interned at MBZUAI, and is a Research Assistant at the GAASH Research Group.`,
      go: { label: "Read the abstract", target: "about" },
    },
  },
  {
    boost: 2,
    keys: ["study", "studies", "college", "university", "degree", "btech", "b.tech", "nit", "education", "student", "school", "graduate", "year", "semester"],
    reply: {
      text: `${profile.first} is a B.Tech student in Information Technology at the National Institute of Technology, Srinagar, and a member of the GAASH Research Lab there. Before that: GGHSS Srinagar, with 96% in 12th grade.`,
      go: { label: "See the trajectory", target: "journey" },
    },
  },
  {
    boost: 2,
    keys: ["research", "interest", "interests", "focus", "grounding", "multimodal", "vision", "agentic", "agents", "gui", "work on", "working on"],
    reply: {
      text: `The research is about how models see and act inside software: visual grounding, GUI agents and multimodal systems. That led to MedSPOT (ECCV 2026), a clinical GUI grounding benchmark, and a co-authored survey on agentic AI systems.`,
      go: { label: "Open the papers", target: "publications" },
    },
  },
  {
    boost: 3,
    keys: ["mbzuai", "intern", "internship", "abu dhabi", "experience", "worked"],
    reply: {
      text: `${journey[2].when}: ${journey[2].title} at ${journey[2].place}. ${journey[2].desc}`,
      go: { label: "See the trajectory", target: "journey" },
    },
  },
  {
    boost: 2,
    keys: ["gaash", "lab", "current", "currently", "job", "now", "position", "role"],
    reply: {
      text: `Right now: ${journey[3].title} at ${journey[3].place}, working on ${journey[3].desc.charAt(0).toLowerCase() + journey[3].desc.slice(1)}`,
    },
  },
  {
    boost: 2,
    keys: ["paper", "papers", "publication", "publications", "publish", "published", "arxiv", "preprint", "citation", "cite"],
    reply: {
      text: `Two so far. ${medspot.title}: ${medspot.subtitle} (${medspot.venue}, first author), and ${survey.title}: ${survey.subtitle} (a survey, second author).`,
      go: { label: "Open the papers", target: "publications" },
    },
  },
  {
    boost: 3,
    keys: ["medspot", "benchmark", "clinical", "medical", "eccv", "hospital"],
    reply: {
      text: `${medspot.title} (${medspot.venue}) tests how well multimodal LLMs find and act on UI elements in medical imaging software, step by step. It has ${medspot.stats.map((s) => `${s.n} ${s.l}`).join(", ")}.`,
      links: medspot.links,
      go: { label: "Show the paper", target: "publications" },
    },
  },
  {
    boost: 3,
    keys: ["survey", "models to agents", "agentic ai systems", "review paper", "taxonomy"],
    reply: {
      text: `"${survey.title}: ${survey.subtitle}" is a survey ${profile.first} co-wrote as second author. It covers ${list(survey.topics.slice(0, 5))}, plus benchmarks and open problems.`,
      links: survey.links,
      go: { label: "Show the paper", target: "publications" },
    },
  },
  {
    boost: 2,
    keys: ["project", "projects", "built", "build", "made", "portfolio", "github repos", "work samples"],
    reply: {
      text: `A few favourites: ${list(all.map((p) => p.title))}. Ask about any of them by name.`,
      go: { label: "Show the projects", target: "projects" },
    },
  },
  {
    boost: 3,
    keys: ["repomind", "rag", "codebase", "retrieval"],
    reply: { text: `${featured[0].title}: ${featured[0].desc} Built with ${list(featured[0].tech)}.`, links: [{ label: "Code", href: featured[0].link, gh: true }] },
  },
  {
    boost: 3,
    keys: ["airline", "fuel", "flight", "aviation", "dispatcher"],
    reply: { text: `${featured[1].title}: ${featured[1].desc} Built with ${list(featured[1].tech)}.`, links: [{ label: "Code", href: featured[1].link, gh: true }] },
  },
  {
    boost: 3,
    keys: ["hpc", "slurm", "cluster", "sacctmgr", "supercomputer", "admin portal", "infrastructure"],
    reply: { text: `${featured[2].title}: ${featured[2].desc} Built with ${list(featured[2].tech)}.`, links: [{ label: "Code", href: featured[2].link, gh: true }] },
  },
  {
    boost: 3,
    keys: ["risc", "riscv", "risc-v", "rv32i", "simulator", "assembly", "cpu"],
    reply: { text: `${systems[0].title}: ${systems[0].desc}`, links: [{ label: "Code", href: systems[0].link, gh: true }] },
  },
  {
    boost: 3,
    keys: ["signal", "encoding", "line coding", "manchester", "modulation", "nrz", "sfml"],
    reply: { text: `${systems[1].title}: ${systems[1].desc}`, links: [{ label: "Code", href: systems[1].link, gh: true }] },
  },
  {
    boost: 2,
    keys: ["skill", "skills", "stack", "tech", "technologies", "languages", "tools", "know", "python", "pytorch", "react", "django"],
    reply: { text: Object.entries(skills).map(([k, v]) => `${k}: ${v.join(", ")}.`).join(" ") },
  },
  {
    boost: 2,
    keys: ["contact", "email", "mail", "reach", "hire", "hiring", "collaborate", "collaboration", "talk", "connect", "message"],
    reply: {
      text: `The easiest way is email: ${profile.email}. ${profile.first} is also on GitHub and LinkedIn.`,
      links: [
        { label: "Email", href: `mailto:${profile.email}` },
        { label: "LinkedIn", href: profile.linkedin },
      ],
      go: { label: "Go to contact", target: "contact" },
    },
  },
  {
    boost: 1.5,
    keys: ["github", "code", "repo", "repos"],
    reply: { text: "All the code is on GitHub.", links: [{ label: "github.com/RozainMalik", href: profile.github, gh: true }] },
  },
  {
    boost: 1.5,
    keys: ["linkedin", "cv", "resume"],
    reply: { text: "LinkedIn has the full background.", links: [{ label: "LinkedIn", href: profile.linkedin }] },
  },
  {
    keys: ["where", "location", "based", "from", "kashmir", "srinagar", "live"],
    reply: { text: `Based in ${profile.meta[1]}.` },
  },
  {
    keys: ["thanks", "thank", "thx", "great", "cool", "nice", "awesome"],
    reply: { text: "Anytime. Anything else you'd like to know?" },
  },
];

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const compiled = intents.map((it) => ({
  ...it,
  tests: it.keys.map((k) => ({
    re: new RegExp(k.includes(" ") ? escape(k) : `\\b${escape(k)}\\b`, "i"),
    weight: k.split(" ").length * (it.boost ?? 1),
  })),
}));

export const suggestions = ["What does Rozain research?", "Tell me about MedSPOT", "Show me projects", "What's the tech stack?", "How can I contact Rozain?"];

export function answer(question) {
  const q = question.toLowerCase().replace(/[’']/g, "'");
  let best = null, bestScore = 0;
  for (const it of compiled) {
    const score = it.tests.reduce((s, t) => s + (t.re.test(q) ? t.weight : 0), 0);
    if (score > bestScore) { best = it; bestScore = score; }
  }
  if (best) return best.reply;
  return {
    text: "I'm not sure about that one. Try one of these:",
    sticker: "cringe",
    chips: suggestions.slice(0, 3),
  };
}
