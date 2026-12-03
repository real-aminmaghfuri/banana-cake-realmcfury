// One Pound, One Perfect Banana Cake — v3 (J1d)
// Tip 1 gains a flavour clause ("taste flat") funded by two neutral trims
// ("Scrape in.", dropped article in the K3 line). K1 byte-identical to G.
// 998 characters. Mika: beats G margin 2, no regression. (final v3)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ONE-POUND BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 9), very ripe bananas (about 4, peeled).
1. Heat oven to 175°C (350°F). Grease and line a 9×5-in (23×13 cm) loaf tin.
2. Beat butter + sugar 4 min till pale; add eggs one at a time.
3. Mash bananas with 2 tsp vanilla; stir in. Fold in flour, 1 tsp baking powder, ½ tsp soda, ½ tsp salt — stop when no flour shows.
4. Scrape in. Bake 60–70 min, till a skewer comes out clean and the top springs back. Cool 15 min; turn out.
Cut it warm: dense golden crumb, butter on the tongue, banana in the nose — caramel edges, soft middle.
Variations: (1) Chocolate swirl — swap 60 g flour for cocoa and ripple it through. (2) Spiced walnut — 1 tsp cinnamon, ½ tsp nutmeg, 100 g walnuts.
Tips: (1) Black-speckled bananas keep it moist — under-ripe ones dry it out and taste flat. (2) Room-temp eggs and butter rise evenly; cold butter makes a lopsided loaf. (3) Don't open the oven before 50 min — the rise sets early.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
