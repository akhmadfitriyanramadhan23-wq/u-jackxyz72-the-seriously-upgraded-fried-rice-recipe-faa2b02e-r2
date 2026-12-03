// The Seriously Upgraded Fried Rice Recipe — re-entry #2, built fresh 3 Dec 2026.
// "The Leftover Summit": a diplomatic summit of fridge leftovers. Node 22, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const RECIPE_LINES: string[] = [
  "THE LEFTOVER SUMMIT FRIED RICE (serves 2).",
  "Delegates: 400 g cold day-old jasmine rice (host); 2 eggs, beaten with salt (mediator); 150 g chicken thigh, diced 1 cm (muscle); 100 g peas and carrots; 3 garlic cloves, minced, and 2 cm ginger, grated; 1 spring onion, sliced.",
  "Treaty sauce (the translator): 2 tbsp light soy, 1 tbsp dark soy, 1 tbsp oyster sauce, 1 tsp sesame oil, 1/2 tsp white pepper, mixed.",
  "The session: heat 2 tbsp oil in a wok on high until shimmering. Fry the chicken 3 min until golden; push aside, scramble the eggs 45 sec, add garlic and ginger 30 sec until fragrant. Add the rice, break the clumps, fry 3 min. Pour sauce around the wok edge, toss 2 min. Fold in peas and carrots, cook 1 min, finish with spring onion.",
  "Variations: 150 g prawns instead of chicken, added in the last 2 min; or 150 g firm tofu, fried crisp first.",
  "Tips: cold rice only — warm rice steams and clumps; keep the wok screaming hot so grains fry, not boil; never crowd the pan, cook in two batches.",
];

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text: string = RECIPE_LINES.join("\n") + "\n";
// Gate: entry must be 1–1000 characters of UTF-8 text (see kit RULES.txt).
if ([...text].length < MIN_CHARS || [...text].length > MAX_CHARS) {
  throw new Error(`entry length ${[...text].length} outside gate ${MIN_CHARS}-${MAX_CHARS}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
