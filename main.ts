import { mkdirSync, writeFileSync } from "node:fs";

// Gate: 1-280 chars, one deadpan museum wall-card sentence, flat curatorial voice.
const entry = `Electric kettle, 2026. A vessel that boiled water in ninety seconds, a speed its owners celebrated daily, then stood beside it waiting anyway.`;

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
