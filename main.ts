import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "You have arrived at your destination. Unfortunately, your destination left twenty minutes ago and is not coming back.";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

if (LINE.trim().length === 0) {
  console.error("error: line must not be blank");
  process.exit(1);
}
if (LINE.length < MIN_LENGTH || LINE.length > MAX_LENGTH) {
  console.error(
    `error: line must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${LINE.length}`
  );
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("error: line must be exactly one line");
  process.exit(1);
}

mkdirSync(dirname("/output/entry.txt"), { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
