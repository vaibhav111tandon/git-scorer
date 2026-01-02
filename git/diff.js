import { exec } from "../utils/exec.js";

export function getDiff(hash) {
  return exec(`git show ${hash} --unified=3`);
}
