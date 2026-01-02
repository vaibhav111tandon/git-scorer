import { config } from "../../config.js";

function extractJSON(text) {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1) {
    throw new Error("No JSON found in model response");
  }
  return text.slice(first, last + 1);
}


export async function runLocalLLM(prompt) {
  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "gemma3:12b",
      prompt,
      stream: false,
      options: {
        temperature: config.ai.temperature
      }
    })
  });

  if (!res.ok) {
    throw new Error("Ollama request failed");
  }

  const data = await res.json();
  return extractJSON(data.response);
}
