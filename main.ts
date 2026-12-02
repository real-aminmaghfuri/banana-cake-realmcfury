// One Pound, One Perfect Banana Cake — winner of Mika's 3-candidate tournament
// (A classic-first, 2–0, margin 2 over B and C) with Mika's fix #1 applied:
// explicit preheat ("Heat oven to 175°C (350°F).") — 987 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 9), very ripe bananas (about 4, peeled).
Beat butter + sugar 4 min till pale. Add eggs one at a time. Mash bananas with 2 tsp vanilla; stir in.
Fold in flour, 1 tsp baking powder, ½ tsp soda, ½ tsp salt — stop when no flour shows.
Heat oven to 175°C (350°F). Scrape into a greased, lined 9×5-in (23×13 cm) loaf tin. Bake 60–70 min, till a skewer comes out clean and the top springs back. Cool 15 min, then turn out.
Dense, buttery, golden crumb; caramelised banana and brown butter in the nose; banana in every bite.
Variations: (1) Chocolate swirl — swap 60 g flour for cocoa and ripple it through. (2) Spiced walnut — 1 tsp cinnamon, ½ tsp nutmeg, 100 g walnuts.
Tips: (1) Black-speckled bananas keep the crumb moist — under-ripe ones dry it out. (2) Room-temperature eggs and butter rise evenly; cold butter makes a lopsided loaf. (3) Don't open the oven before 50 min — the rise sets early.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
