// One line, one autocorrect fail: a condolence text where the phone
// swapped the word that mattered most. Written verbatim to
// /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Each part of the message, in the order it is sent. The middle part
// carries the slip: one word the keyboard replaced.
const PARTS = {
  appeal: "Please keep my grandma in your prayers",
  slip: "she just dyed this morning",
  fallout: "and we're all devastated",
};

// The dash after the appeal sets the sentence up as bad news; the slip
// then quietly undoes it. Parts are joined in sending order, with the
// dash kept attached to the appeal.
function compose(parts: typeof PARTS): string {
  const [head, ...rest] = [parts.appeal, parts.slip, parts.fallout];
  return `${head} — ${rest.join(" ")}.`;
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, compose(PARTS), "utf8");
