import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Solana One-Liner Open — pitch the network itself to a first-timer.
const LINE_A = "Solana is the checkout lane that never closes: send money, mint art, or build an app, ";
const LINE_B = "and it settles before your coffee cools.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
