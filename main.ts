import { mkdirSync, writeFileSync } from "node:fs";

const entry = `THE 7AM RESCUE SCRAMBLE
A 10-minute, one-pan breakfast built from whatever survived the week in a student fridge. About $1.60 a plate, one pan, one bowl.

Ingredients (1 serving):
- 2 eggs
- 100g Greek yogurt
- 1 slice bread
- 30g cheddar, grated
- 50g frozen spinach
- 1 tsp butter or oil
- Salt, pepper, chilli flakes

Steps:
1. Melt the butter in a pan over medium heat. Add the frozen spinach and cook 2 minutes until wilted and the water is gone.
2. Beat the eggs with the yogurt, salt and pepper until smooth. The yogurt makes it creamy, not eggy.
3. Pour into the pan and stir slowly for 2 minutes until just set and glossy.
4. Scatter the cheddar on top, lid on (or a plate) for 1 minute until melted.
5. Toast the bread, pile the scramble on top, finish with chilli flakes.

Protein per serving: ~33g (eggs 12g, yogurt 10g, cheddar 7g, bread 4g). Swap the spinach for any frozen veg or leftovers.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
