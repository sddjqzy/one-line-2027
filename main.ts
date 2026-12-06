import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In 2027 Bitcoin crosses $1 million, gold finally admits it is just shiny Bitcoin for people who fear Wi-Fi, and AI writes the headlines about both.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
