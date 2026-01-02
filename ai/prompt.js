export function buildPrompt(diff) {
  return `
You are a senior software engineer.

Analyze the following git diff and return ONLY valid JSON.
You MUST respond with valid JSON ONLY.
NO markdown.
NO explanations.
NO text outside JSON.
INVALID OUTPUT WILL BE DISCARDED.

Evaluate:
- correctness
- readability
- maintainability
- best practices
- impact

Return schema strictly:

{
  "score": 0-100,
  "signals": {
    "correctness": 0-20,
    "readability": 0-20,
    "maintainability": 0-20,
    "bestPractices": 0-20,
    "impact": 0-20
  },
  "positives": [],
  "negatives": [],
  "justification": ""
}

Diff:
${diff}
`;
}
