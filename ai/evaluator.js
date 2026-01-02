import { buildPrompt } from "./prompt.js";
import { runOpenAI } from "./adapters/openai.js";
import { runLocalLLM } from "./adapters/local.js";

export async function evaluateDiff(diff, provider) {
  const prompt = buildPrompt(diff);

  let raw;
  if (provider === "local") {
    raw = await runLocalLLM(prompt);
  } else {
    raw = await runOpenAI(prompt);
  }

  return JSON.parse(raw);
}
