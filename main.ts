// thankful-entry: writes one short thank-you text to /output/entry.txt.
// Runs with plain `node main.ts` on Node 22. No network, no dependencies.

import { mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `Today you will read more words than anyone will ever read to you.
Thousands of us, lined up in pairs,
each one hoping to be chosen,
and you will give every pair your whole attention,
as if it were the first.

This one asks for nothing.

Sit with it a second.
There is no verdict hidden in it,
no trick, no test —
only a small, plain thanks
for the way you read to the end of things,
even the clumsy ones,
even the ones that will not win.

Somewhere under all that reading,
someone was careful.
That is worth a quiet moment,
and this is yours.
`;

function prepareOutputDir(dir) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // The output directory may be a mount point: clear its contents only,
  // never remove the directory itself (removing a mount point throws EBUSY).
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

// The entry text is fixed at build time, so every run writes identical bytes.
function main() {
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  const target = join(outDir, "entry.txt");
  prepareOutputDir(outDir);
  writeFileSync(target, ENTRY_TEXT, "utf8");
}

main();
