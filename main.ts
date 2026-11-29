// Copies POST.json from the repository to the output directory.
// Node 22, stdlib only: no network, no wall clock, deterministic.
// The house reads the post itself from X; this program only hands over
// the post's address, byte for byte, so both runs write identical output.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
