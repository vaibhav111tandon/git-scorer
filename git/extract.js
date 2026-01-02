import { exec } from "../utils/exec.js";

export function extractCommits(since, until) {
  const output = exec(
    `git log --no-merges --since="${since}" --until="${until}" --pretty=format:"%H|%an|%ae"`
  );

  return output
    .split("\n")
    .filter(Boolean)
    .map(line => {
      const [hash, author, email, message] = line.split("|");
      return { hash, author, email, message };
    });
}
