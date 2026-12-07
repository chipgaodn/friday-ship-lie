// The Friday Ship Lie-Off — one lie, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "If this breaks, Monday me can fix it — he's practically a stranger, and honestly, he owes me one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
