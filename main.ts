// News-image entry (Node 22, standard library only): the poster is the
// entry.png beside this file, and this program copies it to the output
// directory as entry.png.
//
// The copy is verified: a missing or zero-byte source is refused up front,
// the output directory is created when needed, and after copying the
// destination must hold the same byte count as the source, so a partial
// write can never pass as the entry.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("./entry.png", import.meta.url));
if (!existsSync(source)) {
  throw new Error("entry.png is missing beside main.ts");
}
const sourceBytes = statSync(source).size;
if (sourceBytes === 0) {
  throw new Error("entry.png is empty");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
copyFileSync(source, dest);
const destBytes = statSync(dest).size;
if (destBytes !== sourceBytes) {
  throw new Error(`entry.png copy incomplete: wrote ${destBytes} of ${sourceBytes} bytes`);
}
console.log(`wrote ${dest} (${destBytes} bytes)`);
