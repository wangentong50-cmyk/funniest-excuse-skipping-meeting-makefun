// The funniest excuse for skipping a meeting:
// everything that could possibly attend has unionised against it.
// The line is built from three parts, then written out.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "Sorry, I can't make the meeting",
  "my calendar, my Wi-Fi, and my will to attend have all voted",
  "to take the day off together.",
];
const excuse = parts[0] + " — " + parts[1] + " " + parts[2];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
