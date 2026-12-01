// main.ts — program/v1 entrypoint for the make.fun bounty
// "Send X to @hammsyyh_" (u-hamsyh-send-x-to-hammsyyh-257cec1c).
//
// Job: copy POST.json from the repository root into the output directory
// the grader names ($MAKEFUN_OUTPUT_DIR, falling back to /output).
// The repository root is $MAKEFUN_BOT_DIR, falling back to the working
// directory. Stdlib only; no network, no wall clock, no files outside
// the repository. Exits non-zero on any failure, so the two grader runs
// either both write the same bytes or both fail loudly.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const src = join(botDir, "POST.json");

// Parse first: a malformed POST.json must fail here, not silently copy.
JSON.parse(readFileSync(src, "utf8"));

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
