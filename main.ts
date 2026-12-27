import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Dear boss, please excuse him: I rang at 7, got slapped nine times, and watched him flee at 8:40. I've rehearsed this since 7:03: some of us were punctual.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${note}\n`, "utf8");
