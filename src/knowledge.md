<!--
  Knowledge base for the site chatbot (src/bot.js). The bot answers ONLY from this file.

  How to add knowledge:
    ## Title            ← one topic per section. The title is searched heavily.
    keywords: a, b, c   ← optional. Other words people might use for this topic.
    link: Label | url   ← optional, repeatable. Shown as buttons under the answer.
    go: section-id      ← optional. Adds a "jump to" button (about, journey, projects, publications, contact, top).
    type: project       ← optional: project, paper, person or chat (small talk, matched by words only). Lets the bot answer "which projects use React?".
    (blank line)
    The answer text. Write it the way you'd want the bot to say it.

  Keep one topic per section: a small, focused section gets found more reliably than a long one.
-->

## About Rozain
keywords: introduce, introduction, summary, background, overview, herself, bio
default: true
go: about

Rozain Shakeel is an AI researcher and software developer, and a B.Tech student in Information Technology at NIT Srinagar. She works on multimodal systems, agentic AI and visual grounding, interned at MBZUAI in Abu Dhabi, and is a Research Assistant at the GAASH Research Group. She is the first author of MedSPOT (ECCV 2026).

## Name
keywords: name, called, full name, surname, last name, first name
go: top

Her name is Rozain Shakeel.

## What she does
keywords: profession, occupation, role, designation, career, day job
go: about

Rozain splits her time between research and engineering: studying how vision-language models see and act inside software, and building web apps and backend systems. Currently she's a Research Assistant and Software Developer at the GAASH Research Group.

## Research interests
keywords: research, interest, interests, focus, area, field, grounding, multimodal, vision, agentic, agents, gui, vlm
go: publications

Her research is about how models see and act inside software: visual grounding, GUI agents and multimodal systems. That led to MedSPOT (ECCV 2026), a clinical GUI grounding benchmark, and a co-authored survey on agentic AI systems. She is also interested in operating systems and computer architecture.

## Education
keywords: study, studies, studying, college, university, degree, btech, b.tech, nit, education, student, school, graduate
go: journey

Rozain is a B.Tech student in Information Technology at the National Institute of Technology (NIT), Srinagar, and a member of the GAASH Research Lab there. Before that she studied Science and Mathematics at GGHSS Srinagar and scored 96% in 12th grade.

## MBZUAI internship
keywords: mbzuai, intern, internship, abu dhabi, uae, experience, computer vision
go: journey

From December 2025 to March 2026 Rozain was a Research Intern in Computer Vision at MBZUAI (Mohamed bin Zayed University of Artificial Intelligence) in Abu Dhabi. She worked on medical GUI visual grounding, evaluating how vision-language models interpret and localize instructions inside clinical interfaces.

## Current position at GAASH
keywords: gaash, lab, current, currently, now, present, position
go: journey

Right now Rozain is a Software Developer and Research Assistant at the GAASH Research Group in Kashmir, working on agentic AI, GUI grounding and scalable backend systems.

## What she's up to lately
keywords: lately, latest, new, recently, these days, building, busy
go: projects

These days: working as a Research Assistant at GAASH, fresh off publishing MedSPOT (ECCV 2026) and a survey on agentic AI, and building RepoMind AI, a local RAG tool for unfamiliar codebases.

## Papers
keywords: paper, papers, publication, publications, published, publish, arxiv, preprint, citation, cite, scholar
go: publications

Two so far. MedSPOT: A Workflow-Aware Sequential Grounding Benchmark for Clinical GUI (ECCV 2026, first author), and From Models to Agents: A Closer Look into Agentic AI Systems (a survey on Preprints.org, second author).

## MedSPOT
type: paper
keywords: medspot, benchmark, clinical, medical, eccv, hospital, imaging, sequential grounding
link: Paper | https://arxiv.org/abs/2603.19993
link: Project page | https://rozainmalik.github.io/MedSPOT_web/
link: Code | https://github.com/RozainMalik/MedSPOT
go: publications

MedSPOT (ECCV 2026) is a benchmark for how multimodal LLMs find and act on UI elements in medical imaging software. Tasks are scored step by step, and a task ends at the first mistake, because in real clinical software errors compound. It has 216 task videos, 597 annotated keyframes and evaluates 14 models. Rozain is the first author, with Abdul Rahman Mohammad Ali, Muneeb Mushtaq, Tausifa Jan Saleem and Tajamul Ashraf.

## From Models to Agents (survey)
type: paper
keywords: survey, models to agents, agentic ai, agentic systems, review, taxonomy, preprints
link: Paper | https://doi.org/10.20944/preprints202610.1284.v1
link: Awesome list | https://github.com/Tajamul21/awesome-agentic-ai
go: publications

"From Models to Agents: A Closer Look into Agentic AI Systems" (Preprints.org, October 2026) is a survey on what makes an AI system agentic and how it differs from a single-turn assistant, a scripted workflow or plain RAG. It proposes a taxonomy and reviews memory, planning, tool use, multi-agent systems, RL and process rewards, evaluation, and safety. Rozain is the second author; Tajamul Ashraf is the first author.

## Tajamul Ashraf
type: person
keywords: tajamul, ashraf
link: Awesome agentic AI | https://github.com/Tajamul21/awesome-agentic-ai
go: publications

Tajamul Ashraf is a co-author on both of Rozain's papers: the first author of the survey "From Models to Agents" and the last author on MedSPOT. He also maintains the awesome-agentic-ai list that accompanies the survey.

## MedSPOT co-authors
keywords: abdul rahman, mohammad ali, muneeb, mushtaq, tausifa, saleem, coauthor, coauthors, co-author, collaborators, team
go: publications

MedSPOT was written by Rozain Shakeel (first author), Abdul Rahman Mohammad Ali, Muneeb Mushtaq, Tausifa Jan Saleem and Tajamul Ashraf.

## Survey co-authors
keywords: tavaheed, tariq, partha, sarathi, purkayastha, moloud, abdar, janibul, bashir, fida, thoker, adams, kong, coauthor, coauthors
go: publications

The survey "From Models to Agents" was written by Tajamul Ashraf, Rozain Shakeel, Tavaheed Tariq, Partha Sarathi Purkayastha, Moloud Abdar, Janibul Bashir, Fida Mohammad Thoker and Adams Wai Kin Kong.

## Projects
keywords: project, projects, built, build, made, portfolio, repos
go: projects

A few favourites: Rules vs LLMs, RepoMind AI, Veriskan, the Airline Fuel Optimization Agent, the HPC Cluster Admin Portal, a RISC-V simulator, a Digital Signal Generator and Sheen, a snowy browser game. Ask about any of them by name.

## Rules vs LLMs
type: project
keywords: rules vs llms, rules, llm, llms, tax, income tax, nyc 311, data quality, benchmark, gemini, hinglish, cost, accuracy, empirical, when to use an llm
link: Code | https://github.com/RozainMalik/rules-vs-llms
go: projects

Rules vs LLMs asks when you should write a plain rule, when to use statistics, and when an LLM is actually worth its cost. It builds the same systems several ways and measures accuracy, consistency, latency and cost. Project A is an Indian income-tax engine: the rules engine was correct on every test case, while an LLM computing tax directly was right only 16–21% of the time and gave different answers to the same question. Project B is a data-quality layer for 292K NYC 311 service requests, comparing rules, statistics and LLM review on 12 injected corruption types. LLMs earned their cost on messy text: the parser read 49 of 50 English and Hinglish descriptions correctly with zero unsafe guesses. Built in Python with Gemini, pandas, scikit-learn and pytest.

## RepoMind AI
type: project
keywords: repomind, rag, codebase, retrieval, qdrant, ollama, local llm
link: Code | https://github.com/RozainMalik/RepoMind-AI
go: projects

RepoMind AI is a local-first RAG tool: paste a GitHub URL and ask questions about the code. Every answer cites the exact files and line ranges it came from, and everything runs locally. It clones, chunks, embeds and retrieves the repo, built with FastAPI, PostgreSQL, Qdrant, Ollama and React.

## Veriskan
type: project
keywords: veriskan, fraud, fraud detection, credit card, transaction, bank, risk, xgboost, shap, step-up, classifier
link: Code | https://github.com/RozainMalik/veriskan
go: projects

Veriskan scores credit-card transactions for fraud and decides whether to approve, ask for extra verification or block. An XGBoost model does the scoring, the two cutoffs are tuned against a business cost model, and every score comes with SHAP reason codes. On a held-out test set of 56,962 transactions with 98 frauds, it blocked 78, sent 10 to verification and missed 10, while wrongly blocking 4 legitimate customers. Built in Python with XGBoost, scikit-learn, pandas and pytest.

## Airline Fuel Optimization Agent
type: project
keywords: airline, fuel, flight, aviation, dispatcher, route, altitude
link: Code | https://github.com/RozainMalik/Airline-fuel-optimizing-Agent
go: projects

The Airline Fuel Optimization Agent is a dispatcher tool (proof of concept). It takes a filed flight plan, weather and an aircraft profile, searches alternate routes and cruise altitudes, and recommends the fuel-optimal option with a plain-language rationale. Built with .NET, C# and React.

## HPC Cluster Admin Portal
type: project
keywords: hpc, slurm, cluster, sacctmgr, supercomputer, admin portal, paramiko, ssh, quota, infrastructure
link: Code | https://github.com/RozainMalik/hpc_slurm
go: projects

The HPC Cluster Admin Portal is a web portal for running a Slurm HPC cluster: create and manage users, accounts, QoS limits and disk quotas, reset passwords, and watch node status and running jobs live. Every command goes over SSH as a validated argument list, so nothing can be injected into the remote shell. Built with Django REST, React, Paramiko and Slurm.

## RISC-V simulator
type: project
keywords: risc, riscv, risc-v, rv32i, rv32im, simulator, assembler, assembly, cpu, pipeline, hazards, forwarding, architecture
link: Code | https://github.com/RozainMalik/riscV
go: projects

The RISC-V (RV32IM) Simulator is an assembler and simulator that runs in the browser. You write assembly, step forwards or backwards through it, and watch the registers, memory and machine code update. It models a cycle-accurate 5-stage pipeline and shows forwarding, load-use stalls and branch flushes as they happen. Built with TypeScript, React and CodeMirror; it began as a C++ simulator, which is still in the repo.

## Digital Signal Generator
type: project
keywords: signal, encoding, line coding, manchester, modulation, nrz, ami, b8zs, hdb3, pcm, sfml, ncurses
link: Code | https://github.com/RozainMalik/LineEncoding
go: projects

The Digital Signal Generator implements line coding (NRZ-L, NRZ-I, Manchester, AMI, B8ZS, HDB3) with decoders, plus PCM and delta modulation, with both a terminal and a GUI. Built in C++ with SFML and ncurses.

## Sheen
type: project
keywords: sheen, snow, game, walk, winter, lane, kahwa, snowman, pixi, pixijs, webgl
link: Play it | https://sheeeeene.vercel.app/
link: Code | https://github.com/RozainMalik/Sheen
go: projects

Sheen is Kashmiri for snow. It's a small browser game about a quiet walk for two through an old Kashmiri lane in winter, with a kahwa stall, a snowman to build and a cat to pet. Built with TypeScript and PixiJS.

## Skills
keywords: skill, skills, stack, tech, technologies, languages, tools, know, python, c, c++, c#, javascript, typescript, scikit-learn, xgboost, pytorch, tensorflow, hugging face, opencv, langgraph, react, django, fastapi, .net, tailwind, postgresql, mysql, docker, programming

Languages: Python, C, C++, C#, JavaScript, TypeScript. ML and AI: PyTorch, TensorFlow, Hugging Face, OpenCV, scikit-learn, XGBoost, LangGraph, Ollama. Web and backend: React, Django, FastAPI, .NET, Tailwind CSS. Data and infra: PostgreSQL, MySQL, Qdrant, Docker, Slurm/HPC.

## Contact
keywords: contact, email, mail, reach, hire, hiring, collaborate, collaboration, talk, connect, message, available, opportunity
link: Email | mailto:rozainmalik04@gmail.com
link: LinkedIn | https://www.linkedin.com/in/rozain-shakeel-a19b63295/
go: contact

The easiest way to reach Rozain is email: rozainmalik04@gmail.com. She's also on GitHub and LinkedIn.

## GitHub
keywords: github, code, repo, source
link: github.com/RozainMalik | https://github.com/RozainMalik

All of Rozain's code is on GitHub at github.com/RozainMalik.

## LinkedIn and CV
keywords: linkedin, cv, resume
link: LinkedIn | https://www.linkedin.com/in/rozain-shakeel-a19b63295/

LinkedIn has her full background.

## Location
keywords: where, location, based, live, lives, kashmir, srinagar, india, city, country

Rozain is based in Srinagar, Kashmir.

## Personality
keywords: fun, fact, funny, joke, personality, hobby, hobbies, motto, tagline, life

In her own words: "Half my time goes to shipping web apps, the other half to figuring out why a model clicked the wrong button.

## Greeting
type: chat
keywords: hi, hello, hey, salam, assalam, assalamualaikum, yo, morning, evening, sup

Salam! I can tell you about Rozain's research, papers, projects, skills, or how to get in touch.

## About this bot
type: chat
keywords: bot, chatbot, chatgpt, real, human, you, yourself

I'm a small bot built into this site. I answer only from a knowledge file Rozain wrote, so if something isn't in it, I'll say so instead of guessing.

## Thanks
type: chat
keywords: thanks, thank, thx, great, cool, nice, awesome, ok, okay, bye

Anytime. Anything else you'd like to know?
