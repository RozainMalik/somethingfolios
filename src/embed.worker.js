// Runs the embedding model off the main thread so the page never stutters.
// Model: all-MiniLM-L6-v2 (quantized, ~23 MB), downloaded once from the
// Hugging Face CDN the first time someone opens the chat, then cached by the browser.
import { pipeline, env } from "@huggingface/transformers";

env.allowLocalModels = false;
let model;

self.onmessage = async ({ data: { id, texts } }) => {
  try {
    model ??= pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" });
    const out = await (await model)(texts, { pooling: "mean", normalize: true });
    self.postMessage({ id, vectors: out.tolist() });
  } catch (e) {
    self.postMessage({ id, error: String(e?.message ?? e) });
  }
};
