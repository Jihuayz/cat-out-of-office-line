// Cat's Out-of-Office — the auto-reply the cat actually set.
// Gate: UTF-8 text, 1..200 characters, one line, no links.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;

// Feline priorities in office language: the warm router is the desk, and
// urgent matters are processed by being knocked off the counter in order.
const REPLY =
  "Out of office: my human is on vacation, I am asleep on the warm " +
  "router, and all urgent matters will be knocked off the counter in " +
  "the order received.";

function checkReply(text: string): string {
  if (text.trim() !== text) throw new Error("reply must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("reply must stay on one line");
  if (/https?:\/\//i.test(text)) throw new Error("reply must not contain a link");
  if (!/^Out of office:/.test(text)) throw new Error("reply must open as an auto-reply");
  const count = Array.from(text).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`reply is ${count} characters, gate allows 1..${LIMIT}`);
  }
  return text;
}

function main(): void {
  const line = checkReply(REPLY);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`cat out-of-office written (${Array.from(line).length} chars)`);
}

main();
