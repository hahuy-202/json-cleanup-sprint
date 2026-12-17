import { readFileSync } from "node:fs";

type JsonRecord = { id: number } & Record<string, unknown>;

const records = JSON.parse(readFileSync(0, "utf8")) as JsonRecord[];
const firstById = new Map<number, JsonRecord>();

for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);
process.stdout.write(JSON.stringify(cleaned));
