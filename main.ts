import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Frozen-Butter Steam-Lift Pancakes: grated frozen butter stays in cold
   shreds through the chill-rest, then melts in the pan and puffs the crumb. */
const line =
  "Whisk 250g flour, 10g baking powder, 15g sugar, 3g salt, 300ml buttermilk, 1 egg; grate 30g frozen butter for steam lift, chill-rest 10 min, ladle in medium-low pan, flip once bubbles pop, stay open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
