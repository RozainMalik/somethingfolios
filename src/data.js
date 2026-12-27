// All site content lives here — edit this file to update the portfolio.
// The chatbot (src/bot.js) answers from this file too, so keep it accurate.

const gh = (repo) => `https://github.com/RozainMalik/${repo}`;

export const profile = {
  first: "Rozain",
  last: "Shakeel",
  role: "AI Researcher & Software Developer",
  tagline:
    "Half my time goes to shipping web apps, the other half to figuring out why a model clicked the wrong button, and most of the time to",
  taglineAside: {
    text: "ya Allah, iss baar bacha lena",
    translation: "O God, please save me this time",
  },
  meta: ["Srinagar", "Srinagar, Kashmir"],
  email: "rozainmalik04@gmail.com",
  github: "https://github.com/RozainMalik",
  linkedin: "https://www.linkedin.com/in/rozain-shakeel-a19b63295/",
};

// What's happening now — shown next to the name in the hero.
export const now = [
  { k: "Working", v: "Research Assistant, GAASH Research Group" },
  { k: "Published", v: "MedSPOT (ECCV 2026) and a survey on agentic AI", to: "publications" },
  { k: "Building", v: "RepoMind AI, local RAG for unfamiliar codebases", to: "projects" },
];

// Instructions understood by the command bar (the site's navigation).
export const instructions = [
  { text: "go to the top", target: "top", label: "top" },
  { text: "read the abstract", target: "about", label: "about" },
  { text: "trace the trajectory", target: "journey", label: "journey" },
  { text: "show the projects", target: "projects", label: "projects" },
  { text: "open the papers", target: "publications", label: "papers" },
  { text: "send a message", target: "contact", label: "contact" },
];

export const interests = ["multimodal systems", "agentic AI", "visual grounding", "operating systems", "computer architecture"];

// From the tech stack on github.com/RozainMalik
export const skills = {
  Languages: ["Python", "C", "C++", "C#", "JavaScript", "TypeScript"],
  "ML & AI": ["PyTorch", "TensorFlow", "Hugging Face", "OpenCV", "scikit-learn", "XGBoost", "LangGraph", "Ollama"],
  "Web & backend": ["React", "Django", "FastAPI", ".NET", "Tailwind CSS"],
  "Data & infra": ["PostgreSQL", "MySQL", "Qdrant", "Docker", "Slurm / HPC"],
};

// Chronological: t = 0 is the oldest step.
export const journey = [
  {
    action: "STUDY",
    when: "Summer 2023",
    title: "High School",
    place: "GGHSS, Srinagar, Kashmir",
    desc: "Science and Mathematics. Scored 96% in 12th grade.",
  },
  {
    action: "ENROLL",
    when: "2023 — Present",
    title: "B.Tech, Information Technology",
    place: "National Institute of Technology, Srinagar",
    desc: "Going deep on systems, AI and research. Member of the GAASH Research Lab.",
  },
  {
    action: "RESEARCH",
    when: "Dec 2025 — Mar 2026",
    title: "Research Intern, Computer Vision",
    place: "MBZUAI, Abu Dhabi",
    desc: "Medical GUI visual grounding. I evaluated how vision-language models interpret and localize instructions inside clinical interfaces.",
  },
  {
    action: "BUILD",
    when: "Present",
    title: "Software Developer & Research Assistant",
    place: "GAASH Research Group, Kashmir",
    desc: "Agentic AI, GUI grounding and scalable backend systems.",
    current: true,
  },
];

// Pulled from github.com/RozainMalik. `flow` is the real pipeline from each README.
export const featured = [
  {
    title: "Rules vs LLMs",
    kind: "Empirical study · when is an LLM worth it?",
    desc: "When is an LLM actually worth its cost? Builds an income-tax engine and a data-quality layer for 292K NYC 311 records several ways, then measures accuracy, consistency, latency and cost. Rules won on calculation; LLMs won on messy English and Hinglish text.",
    flow: ["same task", "rules · stats · LLM", "oracle tests", "hybrid design"],
    tech: ["Python", "Gemini", "pandas", "scikit-learn", "pytest"],
    link: gh("rules-vs-llms"),
  },
  {
    title: "RepoMind AI",
    kind: "Local-first RAG",
    desc: "Paste a GitHub URL and ask questions about the code. Every answer cites the exact files and line ranges it came from, and everything runs locally.",
    flow: ["clone", "chunk", "embed", "retrieve", "answer + sources"],
    tech: ["FastAPI", "PostgreSQL", "Qdrant", "Ollama", "React"],
    link: gh("RepoMind-AI"),
  },
  {
    title: "Veriskan",
    kind: "Fraud scoring · three-tier policy",
    desc: "Scores credit-card transactions and decides whether to approve, ask for extra verification or block. The cutoffs are tuned against a business cost model, and every score comes with the features that drove it. On 56,962 held-out transactions it blocked or challenged 88 of 98 frauds and wrongly blocked 4 legitimate customers.",
    flow: ["transaction", "XGBoost score", "cost-tuned cutoffs", "approve · verify · block"],
    tech: ["Python", "XGBoost", "scikit-learn", "pandas", "pytest"],
    link: gh("veriskan"),
  },
  {
    title: "Airline Fuel Optimization Agent",
    kind: "Dispatcher tool · POC",
    desc: "Takes a filed flight plan, weather and an aircraft profile, searches alternate routes and cruise altitudes, and recommends the fuel-optimal option with a plain-language rationale.",
    flow: ["flight plan", "candidate routes", "simulate burn", "recommend"],
    tech: [".NET", "C#", "React"],
    link: gh("Airline-fuel-optimizing-Agent"),
  },
  {
    title: "HPC Cluster Admin Portal",
    kind: "Infrastructure · Slurm",
    desc: "A web portal for running a Slurm HPC cluster: create and manage users, accounts, QoS limits and disk quotas, reset passwords, and watch node status and running jobs live. Every command goes over SSH as a validated argument list, so nothing can be injected into the remote shell.",
    flow: ["admin action", "validate", "ssh · sacctmgr", "cluster"],
    tech: ["Django REST", "React", "Paramiko", "Slurm"],
    link: gh("hpc_slurm"),
  },
];

export const systems = [
  {
    fig: "riscv",
    title: "RISC-V (RV32IM) Simulator",
    desc: "An assembler and simulator that runs in the browser. Write assembly, step forwards or backwards through it, and watch registers, memory and a cycle-accurate 5-stage pipeline update, with forwarding, stalls and branch flushes shown as they happen.",
    tech: ["TypeScript", "React", "CodeMirror", "Vitest"],
    link: gh("riscV"),
  },
  {
    fig: "signal",
    title: "Digital Signal Generator",
    desc: "Line coding (NRZ-L, NRZ-I, Manchester, AMI, B8ZS, HDB3) with decoders, plus PCM and delta modulation. Terminal and GUI.",
    tech: ["C++", "SFML", "ncurses"],
    link: gh("LineEncoding"),
  },
  {
    fig: "sheen",
    title: "Sheen",
    desc: "Sheen is Kashmiri for snow. A small browser game about a quiet walk for two through an old Kashmiri lane in winter, with a kahwa stall, a snowman to build and a cat to pet.",
    tech: ["TypeScript", "PixiJS", "WebGL"],
    link: gh("Sheen"),
    demo: "https://sheeeeene.vercel.app/",
  },
];

const ME = "Rozain Shakeel";

export const publications = [
  {
    key: "medspot",
    title: "MedSPOT",
    subtitle: "A Workflow-Aware Sequential Grounding Benchmark for Clinical GUI",
    venue: "ECCV 2026",
    authors: [ME, "Abdul Rahman Mohammad Ali", "Muneeb Mushtaq", "Tausifa Jan Saleem", "Tajamul Ashraf"],
    desc: "A benchmark for how multimodal LLMs localize and act on UI elements in medical imaging software. Tasks are scored step by step, and a task ends at the first mistake, because in real clinical software errors compound.",
    stats: [
      { n: "216", l: "task videos" },
      { n: "597", l: "annotated keyframes" },
      { n: "14", l: "models evaluated" },
    ],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2603.19993", primary: true },
      { label: "Project page", href: "https://rozainmalik.github.io/MedSPOT_web/" },
      { label: "Code", href: gh("MedSPOT"), gh: true },
    ],
    bibtex: `@inproceedings{shakeel2026medspot,
  title     = {MedSPOT: A Workflow-Aware Sequential Grounding Benchmark for Clinical GUI},
  author    = {Shakeel, Rozain and Ali, Abdul Rahman Mohammad and Mushtaq, Muneeb and Saleem, Tausifa Jan and Ashraf, Tajamul},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year      = {2026},
  eprint    = {2603.19993},
  archivePrefix = {arXiv}
}`,
  },
  {
    key: "survey",
    title: "From Models to Agents",
    subtitle: "A Closer Look into Agentic AI Systems",
    venue: "Survey · Preprints.org · Oct 2026",
    authors: ["Tajamul Ashraf", ME, "Tavaheed Tariq", "Partha Sarathi Purkayastha", "Moloud Abdar", "Janibul Bashir", "Fida Mohammad Thoker", "Adams Wai Kin Kong"],
    desc: "What makes an AI system agentic, and how it differs from a single-turn assistant, a scripted workflow or plain RAG. The survey proposes a taxonomy and reviews how agents are trained, where they are used, how they are evaluated, and the open problems in long-horizon reasoning, memory, grounding and safe deployment.",
    topics: ["memory", "planning", "tool use", "multi-agent", "RL & process rewards", "evaluation", "safety & governance"],
    links: [
      { label: "Paper", href: "https://doi.org/10.20944/preprints202610.1284.v1", primary: true },
      { label: "Awesome list", href: "https://github.com/Tajamul21/awesome-agentic-ai", gh: true },
    ],
    bibtex: `@article{ashraf2026models,
  title   = {From Models to Agents: A Closer Look into Agentic AI Systems},
  author  = {Ashraf, Tajamul and Shakeel, Rozain and Tariq, Tavaheed and Purkayastha, Partha Sarathi and Abdar, Moloud and Bashir, Janibul and Thoker, Fida Mohammad and Kong, Adams Wai Kin},
  journal = {Preprints},
  year    = {2026},
  doi     = {10.20944/preprints202610.1284.v1}
}`,
  },
];
