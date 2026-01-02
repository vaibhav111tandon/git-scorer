import { config } from "../config.js";

export function filterDiff(diff) {

  if (!diff) return null;

//   for (const file of config.diff.ignoreFiles) {
//     if (diff.includes(file)) return null;
//   }

  if (diff.length > config.diff.maxLength) {
    return diff.slice(0, config.diff.maxLength);
  }

  return diff;
}
