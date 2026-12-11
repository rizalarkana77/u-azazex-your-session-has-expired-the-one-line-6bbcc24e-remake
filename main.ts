// Your Session Has Expired: the password survived, the time did not.
// The notice sets up a survivor, then takes the sting away on the
// final words: the password lived, the forty minutes of typing did not.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const notice =
  "Your session expired. Please log in again; your password " +
  "survived, your forty minutes did not.";

const length = [...notice].length;
if (length < 1 || length > 199) {
  throw new Error(`gate: entry.txt must be 1-199 characters, got ${length}`);
}
if (notice.includes("\n") || notice !== notice.trim()) {
  throw new Error("notice must be one trimmed line");
}
for (const required of ["session expired", "log in again", "did not"]) {
  if (!notice.includes(required)) {
    throw new Error(`notice must keep the expired-session message: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), notice + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
