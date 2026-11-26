import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const entryText =
  "One star, upgraded: he stopped bringing only bills and now pays a biscuit toll at my gate, so I bark politely and spare his ankles. " +
  "Bribery works.";
writeFileSync("/output/entry.txt", entryText, "utf8");
