export const config = {
  diff: {
    maxLength: 8000,
    ignoreFiles: [
      "package-lock.json",
      "yarn.lock",
      "pnpm-lock.yaml",
      "node_modules"
    ]
  },

  scoring: {
    minScore: 0,
    maxScore: 100,
    cosmeticScoreCap: 10
  },

  ai: {
    provider: "openai",
    model: "gpt-4.1",
    temperature: 0.2,
    maxRetries: 2
  }
};
