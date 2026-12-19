import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";

export type Validation = { ok: boolean; reason?: string };

export function validate(text: string): Validation {
  if (text.length < 1) return { ok: false, reason: "empty" };
  if (text.length > 199) return { ok: false, reason: "too long" };
  return { ok: true };
}

function assertEntry(text: string): void {
  if (text !== text.trimEnd()) throw new Error("entry has trailing whitespace");
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length ${text.length} is outside 1-199`);
  }
}

async function main(): Promise<void> {
  assertEntry(SENTENCE);
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const verdict = validate(SENTENCE);
  if (!verdict.ok) {
    console.error(`invalid sentence: ${verdict.reason}`);
    process.exit(1);
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, SENTENCE, "utf8");
  console.log(`wrote ${target}`);
  console.log(`length: ${SENTENCE.length}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}