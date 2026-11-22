// The site chatbot. No AI service, no API key: it finds the best-matching
// section of src/knowledge.md (see src/rag.js) and answers with it, so it can
// never make things up. To teach it something, edit knowledge.md.
import kb from "./knowledge.md?raw";
import { createBot } from "./rag.js";

export const suggestions = ["What does Rozain research?", "Tell me about MedSPOT", "Show me projects", "What's the tech stack?", "How can I contact Rozain?"];

// Meaning-based search runs in a Web Worker (src/embed.worker.js).
let worker = null;
let seq = 0;
const pending = new Map();

function embed(texts) {
  if (!worker) {
    worker = new Worker(new URL("./embed.worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => {
      const p = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) p?.reject(new Error(data.error));
      else p?.resolve(data.vectors);
    };
    worker.onerror = (e) => {
      pending.forEach((p) => p.reject(e));
      pending.clear();
    };
  }
  return new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    worker.postMessage({ id, texts });
  });
}

// Skip the model download for visitors who asked to save data; word search still works.
const saveData = typeof navigator !== "undefined" && navigator.connection?.saveData;
const bot = createBot(kb, { suggestions, embed: saveData ? undefined : embed });

export const answer = bot.answer;
export const warmBot = bot.warm;
