import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I held through a hundred drizzles, but that sideways gust flipped me " +
  "inside out " +
  "to read your phone, and honestly, anyone sprinting to a 9:00 meeting in " +
  "white sneakers had already chosen the puddle.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
