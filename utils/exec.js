import { execSync } from "child_process";

export function exec(command) {
  try {
    return execSync(command, {
      encoding: "utf-8",
      stdio: ["pipe", "pipe", "ignore"]
    }).trim();
  } catch (e) {
    return "";
  }
}
