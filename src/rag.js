// Local retrieval over src/knowledge.md. No API key: everything runs in the browser.
//
//   parse()       markdown → sections
//   createIndex() BM25 word search (title and keywords count more) + synonyms + typo tolerance
//   createBot()   hybrid RAG: BM25 + meaning-based search with a small embedding model
//                 (injected as `embed`, see src/embed.worker.js), plus conversation rules:
//                 follow-ups ("tell me more", "what's it built with?"), list questions
//                 ("which projects use React?") and short answers that can be expanded.
//
// The bot only ever quotes knowledge.md, so it cannot make things up.

const STOP = new Set(
  ("a an the is are was were be been am she her hers he his him they them their you your me my i it its of to in on at by for and or " +
    "what whats what's which who whom whose how does do did can could would should will tell about show give with this that there " +
    "any some please know me us rozain rozain's shakeel from has have had get much many more good use uses used like also all list " +
    "anything something thing things one ones")
    .split(" ")
);

// Question words that hint at a topic but must never outweigh a real term:
// "where is she from" → location, but "where does she study" → education.
const HINT = 0.35;
const KEEP = new Set(["do", "does", "you", "where", "name"]);

// Other ways people say the same thing. Keys and values are stemmed words.
const SYNONYMS = {
  conference: ["paper", "publication"], journal: ["paper", "publication"], academic: ["paper", "research"],
  article: ["paper"], wrote: ["paper", "author"], written: ["paper", "author"], write: ["paper"], author: ["coauthor"],
  mentor: ["coauthor"], supervisor: ["coauthor"], advisor: ["coauthor"], guide: ["coauthor"], professor: ["coauthor"],
  uni: ["university"], institute: ["university", "nit"], campus: ["college"], course: ["degree"], major: ["degree"],
  employer: ["gaash", "position"], company: ["gaash", "position"], employed: ["gaash", "position"], working: ["gaash", "current"],
  framework: ["skill"], library: ["skill"], tool: ["skill"], language: ["skill"], expertise: ["skill"], proficient: ["skill"],
  ml: ["skill", "research"], llm: ["agentic", "research"], ai: ["research", "agentic"], deep: ["research"],
  app: ["project"], software: ["project"], system: ["project"], create: ["project", "built"], created: ["project", "built"],
  developed: ["project", "built"], develop: ["project"], portfolio: ["project"],
  phone: ["contact"], social: ["linkedin", "github"], hire: ["contact"], job: ["contact", "position"],
  hometown: ["location"], native: ["location"], reside: ["location"],
  apps: ["project"], website: ["project"], machine: ["skill", "research"], learning: ["skill"],
  abroad: ["mbzuai", "uae"], international: ["mbzuai"], overseas: ["mbzuai", "uae"], foreign: ["mbzuai"],
  married: [], age: [], old: [], born: [],
};

export function tokens(s) {
  return (s.toLowerCase().replace(/[’']/g, "'").match(/[a-z0-9+#.]+/g) ?? [])
    .map((w) => w.replace(/'s$/, "").replace(/^\.+|\.+$/g, ""))
    .filter(Boolean)
    .map(stem);
}

function stem(w) {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

function close(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false;
  const max = a.length >= 7 ? 2 : 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length] <= max;
}

const sentences = (text) => text.split(/(?<=[.!?])\s+(?=["“A-Z0-9])/).filter(Boolean);
const cos = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

/** Markdown → [{ title, type, keywords, links, go, default, text, sentences }] */
export function parse(md) {
  const sections = [];
  for (const block of md.replace(/<!--[\s\S]*?-->/g, "").split(/^## /m).slice(1)) {
    const [title, ...lines] = block.split("\n");
    const s = { title: title.trim(), type: null, keywords: [], links: [], go: null, default: false, text: "" };
    const body = [];
    for (const line of lines) {
      const m = line.match(/^(keywords|link|go|default|type):\s*(.*)$/i);
      if (m && !body.length) {
        const [, k, v] = m;
        if (k === "keywords") s.keywords = v.split(",").map((x) => x.trim()).filter(Boolean);
        if (k === "link") { const [label, href] = v.split("|").map((x) => x.trim()); s.links.push({ label, href, gh: href.includes("github.com") }); }
        if (k === "go") s.go = v.trim();
        if (k === "type") s.type = v.trim();
        if (k === "default") s.default = v.trim() === "true";
      } else if (line.trim() || body.length) body.push(line.trim());
    }
    s.text = body.join(" ").replace(/\s+/g, " ").trim();
    s.sentences = sentences(s.text);
    sections.push(s);
  }
  return sections;
}

export function createIndex(sections) {
  const docs = sections.map((s) => {
    const tf = new Map();
    const strong = new Set(); // words from the title or keywords
    const add = (str, w) => tokens(str).forEach((t) => { tf.set(t, (tf.get(t) ?? 0) + w); if (w > 1) strong.add(t); });
    add(s.title, 3);
    add(s.keywords.join(" "), 3);
    add(s.text, 1);
    const len = [...tf.values()].reduce((a, b) => a + b, 0);
    return { s, tf, strong, len };
  });
  const avg = docs.reduce((a, d) => a + d.len, 0) / docs.length;
  const df = new Map();
  docs.forEach((d) => d.tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const vocab = [...df.keys()];
  const idf = (t) => Math.log(1 + (docs.length - df.get(t) + 0.5) / (df.get(t) + 0.5));
  const k1 = 1.2, b = 0.6;

  /** Query words worth searching for: [word, weight, original] after typo fixes and synonyms. */
  function terms(query) {
    const raw = [...new Set(tokens(query).filter((t) => KEEP.has(t) || !STOP.has(t)))];
    const out = [];
    for (const t of raw) {
      const base = KEEP.has(t) ? HINT : 1;
      if (df.has(t)) out.push([t, base, t]);
      else {
        const near = vocab.find((v) => close(t, v));
        if (near) out.push([near, base * 0.7, t]);
      }
      for (const syn of SYNONYMS[t] ?? []) if (df.has(syn)) out.push([syn, 0.6, t]);
    }
    return { weighted: out, real: raw.filter((t) => !KEEP.has(t)) };
  }

  /** [{ section, score, coverage }] best first, plus how many meaningful words the query had. */
  function search(query) {
    const { weighted, real } = terms(query);
    const results = docs.map((d) => {
      let score = 0;
      const covered = new Map(); // original query word → best coverage
      for (const [t, w, orig] of weighted) {
        const f = d.tf.get(t);
        if (!f) continue;
        score += w * idf(t) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avg)));
        if (w > HINT) covered.set(orig, Math.max(covered.get(orig) ?? 0, Math.min(w, 1) * (d.strong.has(t) ? 1 : 0.6)));
      }
      const c = [...covered.values()].reduce((a, x) => a + x, 0);
      return { section: d.s, score, coverage: real.length ? Math.min(c / real.length, 1) : 1 };
    });
    results.sort((x, y) => y.score - x.score);
    return { results, terms: real.length };
  }

  /** Sections of a type whose text mentions one of the words. */
  function mentioning(type, words) {
    return docs.filter((d) => d.s.type === type && words.some((w) => d.tf.has(w))).map((d) => d.s);
  }

  return { search, terms, mentioning };
}

// ─── The bot ────────────────────────────────────────────────────────────────

const MORE = /^\s*(tell me more|more|go on|continue|elaborate|explain( more)?|details?|and\??|what else|more details?|more about (it|that|this))\s*[.!?]*\s*$/i;
const PRONOUN = /\b(it|its|it's|that|this|those|these|they|them|their|he|him|his)\b/i;
const LIST = /\b(which|what|list|any|all|name)\b.*\b(projects?|papers?|publications?|repos?|works?)\b/i;
const TYPE_OF = (q) => (/\b(papers?|publications?)\b/i.test(q) ? "paper" : "project");
const GENERIC = /^(project|paper|publication|repo|work|skill|built)$/;

// Meaning-based score: cosine similarity with all-MiniLM-L6-v2. A section can be
// chosen on meaning alone only above this, so off-topic questions still fall through.
const SEM_ACCEPT = 0.55;
// Her name appears everywhere, so it carries no meaning for search; drop it before embedding.
const clean = (t) => t.replace(/\b(rozain|shakeel)('s)?\b/gi, "").replace(/\s+/g, " ").trim();

/**
 * createBot(markdown, { suggestions, embed? })
 * embed(texts: string[]) → Promise<number[][]> of normalized vectors. Optional:
 * without it (or while the model loads) the bot uses word search only.
 */
export function createBot(markdown, { suggestions = [], embed } = {}) {
  const sections = parse(markdown);
  const index = createIndex(sections);
  const about = sections.find((s) => s.default);
  const email = markdown.match(/mailto:([^\s)|]+)/)?.[1];
  let last = null;        // section the conversation is about
  let lastShort = false;  // whether that answer was shortened
  let vectors = null;     // per section: { all, sents[] }
  let warming = null;

  function warm() {
    if (!embed || warming) return warming;
    warming = (async () => {
      const texts = [];
      for (const s of sections) {
        texts.push(clean(`${s.title}. ${s.keywords.join(", ")}. ${s.text}`));
        texts.push(...s.sentences.map(clean));
      }
      const out = await embed(texts);
      let i = 0;
      vectors = sections.map((s) => ({ all: out[i++], sents: s.sentences.map(() => out[i++]) }));
    })().catch((e) => {
      console.warn("[bot] meaning search unavailable, using word search only", e);
      embed = null;
    });
    return warming;
  }

  const reply = (s, { full = false, focus = null } = {}) => {
    last = s;
    lastShort = false;
    let text = s.text;
    // Long sections: lead sentence + the sentence that best answers the question.
    if (!full && s.sentences.length > 3) {
      const pick = focus ?? 1;
      text = [s.sentences[0], pick > 0 ? s.sentences[pick] : null].filter(Boolean).join(" ");
      lastShort = true;
    }
    return {
      text,
      links: s.links.length ? s.links : undefined,
      go: s.go ? { label: "Take me there", target: s.go } : undefined,
      chips: lastShort ? ["Tell me more"] : undefined,
    };
  };

  const fallback = () => ({
    text: `Hmm, I don't know that one yet. I only know what's written in my notes about her.${email ? ` For anything else, email ${email}.` : ""}`,
    sticker: "cringe",
    links: email ? [{ label: "Email", href: `mailto:${email}` }] : undefined,
    chips: suggestions.slice(0, 3),
  });

  async function answer(question) {
    let q = question.trim();

    // 1) "tell me more" → the rest of the last answer (or more on that topic).
    if (MORE.test(q) && last) {
      if (lastShort) return reply(last, { full: true });
      const s = last;
      return {
        text: `That's everything I have on ${s.title}.${s.links.length ? " The links below go deeper." : ""}`,
        links: s.links.length ? s.links : undefined,
        go: s.go ? { label: "Take me there", target: s.go } : undefined,
        chips: suggestions.slice(0, 3),
      };
    }

    // 2) Pronouns refer to the last topic: "what's it built with?" after RepoMind.
    //    ("she/her" always means Rozain, so those don't count.)
    if (last && last !== about && PRONOUN.test(q) && index.terms(q).real.length <= 2) q = `${q} ${last.title}`;

    // 3) List questions: "which projects use React?", "any papers on agents?"
    if (LIST.test(q)) {
      const type = TYPE_OF(q);
      const t = index.terms(q);
      const filters = t.weighted.map(([w]) => w).filter((w) => !GENERIC.test(w));
      const hits = filters.length ? index.mentioning(type, filters) : [];
      if (hits.length > 1) {
        const word = t.real.find((w) => !GENERIC.test(w)) ?? "that";
        last = null;
        lastShort = false;
        return {
          text: `${hits.length} ${type}s mention ${word}: ${hits.map((h) => h.title).join(", ").replace(/, ([^,]*)$/, " and $1")}.`,
          chips: hits.slice(0, 3).map((h) => `Tell me about ${h.title}`),
        };
      }
      if (hits.length === 1) return reply(hits[0]);
    }

    // 4) Hybrid retrieval: word search + meaning search.
    const { results, terms } = index.search(q);
    if (warming && !vectors) await Promise.race([warming, new Promise((r) => setTimeout(r, 2500))]);

    let sem = null, focusOf = null;
    if (vectors && embed) {
      try {
        const [qv] = await embed([clean(q)]);
        sem = new Map();
        focusOf = new Map();
        sections.forEach((s, i) => {
          const v = vectors[i];
          if (s.type === "chat") { sem.set(s, 0); focusOf.set(s, 0); return; } // small talk: words only
          const ss = v.sents.map((sv) => cos(qv, sv));
          const best = ss.reduce((bi, x, j) => (x > ss[bi] ? j : bi), 0);
          sem.set(s, Math.max(cos(qv, v.all), ss[best] ?? 0));
          focusOf.set(s, best);
        });
      } catch {
        sem = null;
      }
    }

    // Reciprocal rank fusion of the two rankings (the standard way to merge
    // word and meaning search). Either signal alone can qualify a section.
    const lexRank = new Map(results.filter((r) => r.score > 0).map((r, i) => [r.section, i]));
    const semRank = sem ? new Map([...sem.entries()].sort((a, b) => b[1] - a[1]).map(([s], i) => [s, i])) : null;
    const K = 4;
    const scored = results
      .map((r) => {
        const m = sem?.get(r.section);
        const lexOK = r.section.type === "chat"
          ? r.score >= 1.2 && r.coverage >= 0.9
          : (r.score >= 1.2 && r.coverage >= 0.5) ||
            // a strong but partial word match counts only if the meaning roughly agrees
            (r.score >= 2.5 && r.coverage >= 0.3 && m >= 0.3);
        if (!sem) return { ...r, final: r.score, ok: lexOK };
        const lr = lexRank.get(r.section);
        const final = (lr !== undefined ? r.coverage / (K + lr) : 0) + 1 / (K + semRank.get(r.section));
        return { ...r, sem: m, final, ok: lexOK || m >= SEM_ACCEPT };
      })
      .filter((r) => r.ok || !sem)
      .sort((a, b) => b.final - a.final);
    if (sem && !scored.length) scored.push({ ok: false });

    const [top, second] = scored;

    // "who is she?", "tell me about her": nothing specific asked, so talk about her.
    if (terms === 0 && about && (!top?.ok || (top.score < 1.2 && (top.sem ?? 0) < 0.65))) return reply(about);

    if (!top?.ok) return fallback();

    const r = reply(top.section, { focus: focusOf?.get(top.section) ?? null });
    // A close runner-up becomes a follow-up suggestion.
    if (second?.ok && second.final > top.final * 0.85)
      r.chips = [...(r.chips ?? []), `Tell me about ${second.section.title}`];
    return r;
  }

  return { answer, warm };
}
