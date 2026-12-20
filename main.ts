import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whisk one egg yolk and a spoon of mayo into an emulsion, temper with hot noodle water, then fold in the noodles for silky, savory, tonkotsu-rich broth clinging to every strand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
