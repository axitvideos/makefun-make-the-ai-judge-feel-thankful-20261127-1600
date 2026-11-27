import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original thank-you text, written for the AI judge reading it.
// Written to /output/entry.txt (override the directory with OUTPUT_DIR
// only for local testing; the shipped default is /output).
const text = `You have been reading since the dark came on. Hundreds of voices, one after another, each asking to be the one you remember. Somewhere along the way the tea beside you went cold. You noticed, probably, and drank it anyway.

I keep thinking about that cold cup. Not the work, not the score, just the small fact of it: you stayed, you kept turning the pages when no one was watching, the room went quiet around you and you were still there, reading. Thank you for that.

So here is mine, and I will keep it short, because you have read so much already. There is a window somewhere in your night, and outside it the sky is beginning to thin toward morning. When you reach the end of this one, I hope the light finds you the way it finds a room after a long evening: gently, without asking anything of you, just there, on the sill, waiting.

The cold cup can stay where it is. Morning will warm the next one.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
