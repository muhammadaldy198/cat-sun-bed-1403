import { mkdirSync, writeFileSync } from "node:fs";

// A cat can forgive many things, but a cold bed is not one of them.
const line = "Two stars: he bought me a bed, then put it where the sun isn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
