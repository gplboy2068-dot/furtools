// Breed + food related-link payloads (GSC interlinking, phase 2 C3, 2026-12-04).
//
// The 16 GSC-target breeds and 75 GSC-target foods render from D1 live
// (see phase2/c3/report.md) — these are the FULL REPLACEMENT values for the
// breeds.related_tool_slugs / breeds.related_article_slugs and
// foods.related_food_slugs columns (JSON arrays in D1). Existing tool slugs
// are included in full — do not merge-append, or tools duplicate.
//
// Validated 2026-12-04 against live /api/blog (117 posts), TOOLS_SUMMARY
// (238 tools) and live /api/foods (523 foods): no self-links, no duplicates
// within any list, every related slug exists; 75/75 foods receive >=1 new
// inbound link from the payload set. Generated from
// gsc-2026-12-04/phase2/c3/d1-breed-payloads.json and
// gsc-2026-12-04/phase2/c3/d1-food-payloads.json — do not hand-edit;
// regenerate from those files.
//
// Applied by the admin-only endpoint GET/POST /api/admin/breed-food-links
// (src/server.ts) via the /admin/breed-food-links page. The endpoint
// re-validates every slug against live D1 at apply time and skips +
// reports any row that fails validation instead of writing bad data.

export interface BreedRelatedLinks {
  slug: string;
  /** Full replacement for breeds.related_tool_slugs (JSON array in D1). */
  related_tool_slugs: string[];
  /** Full replacement for breeds.related_article_slugs (JSON array in D1). */
  related_article_slugs: string[];
}

export interface FoodRelatedLinks {
  slug: string;
  /** Full replacement for foods.related_food_slugs (JSON array in D1). */
  related_food_slugs: string[];
}

export const BREED_RELATED_LINKS: BreedRelatedLinks[] = [
  {
    slug: "beagle",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-walking-calculator"],
    related_article_slugs: ["dog-body-language", "dog-dna-tests-explained", "pet-weight-loss", "measure-pet-food"],
  },
  {
    slug: "british-shorthair",
    related_tool_slugs: ["cat-age-calculator", "cat-food-calculator", "cat-bmi-calculator"],
    related_article_slugs: ["cat-grooming-by-coat", "cat-coat-genetics", "happy-cat-signs", "wet-vs-dry-cat-food"],
  },
  {
    slug: "bulldog",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-bmi-calculator"],
    related_article_slugs: ["flat-faced-breeds-heat", "heatstroke-signs-dogs", "summer-safety-dogs", "pet-itch-guide"],
  },
  {
    slug: "cockatiel",
    related_tool_slugs: ["bird-wing-clipping-guide", "bird-cage-size-calculator", "bird-seed-portion-calculator"],
    related_article_slugs: ["backyard-birding", "bird-proofing-home", "parrot-molting", "parrot-harness-training"],
  },
  {
    slug: "french-bulldog",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-bmi-calculator"],
    related_article_slugs: ["flat-faced-breeds-heat", "heatstroke-signs-dogs", "summer-safety-dogs", "noise-phobia-dogs"],
  },
  {
    slug: "german-shepherd",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-walking-calculator", "dog-exercise-needs-calculator"],
    related_article_slugs: ["dog-stress-ladder", "dog-body-language", "noise-phobia-dogs", "calming-signals"],
  },
  {
    slug: "golden-retriever",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-walking-calculator"],
    related_article_slugs: ["puppy-socialization-guide", "dog-dna-tests-explained", "pet-weight-loss", "dog-body-language"],
  },
  {
    slug: "holland-lop",
    related_tool_slugs: ["rabbit-food-calculator", "rabbit-hay-portion-calculator"],
    related_article_slugs: ["small-pet-obesity", "nocturnal-pet-enrichment", "measure-pet-food"],
  },
  {
    slug: "labrador-retriever",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-calorie-calculator"],
    related_article_slugs: ["puppy-socialization-guide", "pet-weight-loss", "measure-pet-food", "dog-dna-tests-explained"],
  },
  {
    slug: "maine-coon",
    related_tool_slugs: ["cat-age-calculator", "cat-food-calculator", "cat-weight-calculator"],
    related_article_slugs: ["cat-grooming-by-coat", "cat-coat-genetics", "happy-cat-signs", "wet-vs-dry-cat-food"],
  },
  {
    slug: "persian-cat",
    related_tool_slugs: ["cat-age-calculator", "cat-food-calculator", "pet-grooming-cost-estimator"],
    related_article_slugs: ["cat-grooming-by-coat", "cat-coat-genetics", "cat-asthma", "happy-cat-signs"],
  },
  {
    slug: "poodle",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-walking-calculator"],
    related_article_slugs: ["dog-body-language", "atopic-dermatitis-dogs", "pet-itch-guide", "dog-dna-tests-explained"],
  },
  {
    slug: "quarter-horse",
    related_tool_slugs: ["horse-farrier-schedule", "horse-age-calculator", "horse-feed-calculator"],
    related_article_slugs: ["barefoot-transition", "hoof-balance-guide", "hoof-nutrition", "hoof-rot-prevention"],
  },
  {
    slug: "ragdoll",
    related_tool_slugs: ["cat-age-calculator", "cat-food-calculator", "cat-play-time-calculator"],
    related_article_slugs: ["happy-cat-signs", "shy-cat-settling-in", "cats-showing-trust", "wet-vs-dry-cat-food"],
  },
  {
    slug: "siamese-cat",
    related_tool_slugs: ["cat-age-calculator", "cat-food-calculator", "cat-play-time-calculator"],
    related_article_slugs: ["happy-cat-signs", "cats-showing-trust", "shy-cat-settling-in", "wet-vs-dry-cat-food"],
  },
  {
    slug: "siberian-husky",
    related_tool_slugs: ["dog-age-calculator", "dog-food-calculator", "dog-walking-calculator", "cold-weather-safety-score"],
    related_article_slugs: ["paw-balms-cold-weather", "summer-safety-dogs", "heatstroke-signs-dogs", "dog-body-language"],
  },
];

export const FOOD_RELATED_LINKS: FoodRelatedLinks[] = [
  {
    slug: "alcohol-beer",
    related_food_slugs: ["coffee-caffeine", "chocolate-dark-milk", "xylitol-birch-sugar", "grapes-raisins"],
  },
  {
    slug: "almonds",
    related_food_slugs: ["macadamia-nuts", "walnuts-black", "peanut-butter-xylitol-free"],
  },
  {
    slug: "apple",
    related_food_slugs: ["pear", "banana", "blueberries", "strawberries"],
  },
  {
    slug: "asparagus",
    related_food_slugs: ["green-beans", "broccoli", "zucchini", "peas"],
  },
  {
    slug: "avocado",
    related_food_slugs: ["orange", "plum", "coconut", "banana"],
  },
  {
    slug: "bacon-sausage",
    related_food_slugs: ["cooked-bones", "raw-fish", "pork-lean-cooked", "lamb-cooked"],
  },
  {
    slug: "banana",
    related_food_slugs: ["apple", "strawberries", "blueberries", "mango"],
  },
  {
    slug: "bell-pepper",
    related_food_slugs: ["cucumber", "zucchini", "broccoli", "carrot"],
  },
  {
    slug: "blackberries",
    related_food_slugs: ["blueberries", "raspberries", "strawberries", "cranberries"],
  },
  {
    slug: "blueberries",
    related_food_slugs: ["blackberries", "raspberries", "strawberries", "cranberries"],
  },
  {
    slug: "bread-plain-white",
    related_food_slugs: ["oatmeal-plain-cooked", "white-rice-cooked", "popcorn-air-popped", "raw-yeast-dough"],
  },
  {
    slug: "broccoli",
    related_food_slugs: ["cauliflower", "cabbage", "green-beans", "asparagus"],
  },
  {
    slug: "cabbage",
    related_food_slugs: ["broccoli", "cauliflower", "lettuce-romaine", "celery"],
  },
  {
    slug: "cantaloupe",
    related_food_slugs: ["watermelon", "mango", "papaya", "pineapple"],
  },
  {
    slug: "carrot",
    related_food_slugs: ["sweet-potato", "pumpkin", "celery", "peas"],
  },
  {
    slug: "cauliflower",
    related_food_slugs: ["broccoli", "cabbage", "green-beans", "zucchini"],
  },
  {
    slug: "celery",
    related_food_slugs: ["carrot", "cucumber", "lettuce-romaine", "green-beans"],
  },
  {
    slug: "cheese-cheddar",
    related_food_slugs: ["cottage-cheese", "greek-yogurt-plain", "cow-milk", "ice-cream"],
  },
  {
    slug: "cherry",
    related_food_slugs: ["grapes-raisins", "plum", "peach", "lemon-lime"],
  },
  {
    slug: "chocolate-dark-milk",
    related_food_slugs: ["xylitol-birch-sugar", "coffee-caffeine", "grapes-raisins", "alcohol-beer"],
  },
  {
    slug: "coconut",
    related_food_slugs: ["mango", "pineapple", "papaya", "banana"],
  },
  {
    slug: "coffee-caffeine",
    related_food_slugs: ["alcohol-beer", "chocolate-dark-milk", "xylitol-birch-sugar", "grapes-raisins"],
  },
  {
    slug: "cooked-beef",
    related_food_slugs: ["cooked-chicken", "cooked-turkey", "lamb-cooked", "pork-lean-cooked"],
  },
  {
    slug: "cooked-bones",
    related_food_slugs: ["raw-fish", "bacon-sausage", "cooked-chicken", "cooked-beef"],
  },
  {
    slug: "cooked-chicken",
    related_food_slugs: ["cooked-turkey", "cooked-beef", "eggs-cooked", "lamb-cooked"],
  },
  {
    slug: "cooked-salmon",
    related_food_slugs: ["sardines-in-water", "tuna-in-water", "shrimp-cooked", "cooked-chicken"],
  },
  {
    slug: "cooked-turkey",
    related_food_slugs: ["cooked-chicken", "cooked-beef", "lamb-cooked", "pork-lean-cooked"],
  },
  {
    slug: "corn-cob",
    related_food_slugs: ["potato-raw-green", "tomato-green-plant", "mushroom-wild", "peas"],
  },
  {
    slug: "cottage-cheese",
    related_food_slugs: ["greek-yogurt-plain", "cheese-cheddar", "cow-milk", "ice-cream"],
  },
  {
    slug: "cow-milk",
    related_food_slugs: ["cheese-cheddar", "greek-yogurt-plain", "cottage-cheese", "ice-cream"],
  },
  {
    slug: "cranberries",
    related_food_slugs: ["blueberries", "blackberries", "raspberries", "strawberries"],
  },
  {
    slug: "cucumber",
    related_food_slugs: ["zucchini", "bell-pepper", "celery", "lettuce-romaine"],
  },
  {
    slug: "eggs-cooked",
    related_food_slugs: ["cooked-chicken", "liver-beef-chicken", "cooked-salmon", "sardines-in-water"],
  },
  {
    slug: "garlic",
    related_food_slugs: ["onion", "leek-shallot", "mushroom-wild", "potato-raw-green"],
  },
  {
    slug: "grapes-raisins",
    related_food_slugs: ["cherry", "chocolate-dark-milk", "xylitol-birch-sugar", "macadamia-nuts"],
  },
  {
    slug: "greek-yogurt-plain",
    related_food_slugs: ["cottage-cheese", "cow-milk", "cheese-cheddar", "ice-cream"],
  },
  {
    slug: "green-beans",
    related_food_slugs: ["peas", "asparagus", "broccoli", "zucchini"],
  },
  {
    slug: "ice-cream",
    related_food_slugs: ["cow-milk", "cheese-cheddar", "chocolate-dark-milk", "greek-yogurt-plain"],
  },
  {
    slug: "kiwi",
    related_food_slugs: ["mango", "papaya", "pineapple", "strawberries"],
  },
  {
    slug: "lamb-cooked",
    related_food_slugs: ["cooked-beef", "cooked-turkey", "pork-lean-cooked", "cooked-chicken"],
  },
  {
    slug: "leek-shallot",
    related_food_slugs: ["onion", "garlic", "mushroom-wild", "rhubarb"],
  },
  {
    slug: "lemon-lime",
    related_food_slugs: ["orange", "grapes-raisins", "cherry", "plum"],
  },
  {
    slug: "lettuce-romaine",
    related_food_slugs: ["spinach", "cucumber", "celery", "cabbage"],
  },
  {
    slug: "liver-beef-chicken",
    related_food_slugs: ["eggs-cooked", "cooked-beef", "cooked-chicken", "sardines-in-water"],
  },
  {
    slug: "macadamia-nuts",
    related_food_slugs: ["walnuts-black", "almonds", "peanut-butter-xylitol-free", "grapes-raisins"],
  },
  {
    slug: "mango",
    related_food_slugs: ["papaya", "pineapple", "cantaloupe", "coconut"],
  },
  {
    slug: "mushroom-wild",
    related_food_slugs: ["onion", "garlic", "potato-raw-green", "tomato-green-plant"],
  },
  {
    slug: "oatmeal-plain-cooked",
    related_food_slugs: ["white-rice-cooked", "bread-plain-white", "popcorn-air-popped", "sweet-potato"],
  },
  {
    slug: "onion",
    related_food_slugs: ["garlic", "leek-shallot", "mushroom-wild", "potato-raw-green"],
  },
  {
    slug: "orange",
    related_food_slugs: ["lemon-lime", "plum", "avocado", "mango"],
  },
  {
    slug: "papaya",
    related_food_slugs: ["mango", "pineapple", "cantaloupe", "kiwi"],
  },
  {
    slug: "peach",
    related_food_slugs: ["plum", "pear", "mango", "cherry"],
  },
  {
    slug: "peanut-butter-xylitol-free",
    related_food_slugs: ["almonds", "xylitol-birch-sugar", "macadamia-nuts", "walnuts-black"],
  },
  {
    slug: "pear",
    related_food_slugs: ["apple", "peach", "plum", "banana"],
  },
  {
    slug: "peas",
    related_food_slugs: ["green-beans", "carrot", "pumpkin", "zucchini"],
  },
  {
    slug: "pineapple",
    related_food_slugs: ["mango", "papaya", "coconut", "kiwi"],
  },
  {
    slug: "plum",
    related_food_slugs: ["peach", "cherry", "pear", "orange"],
  },
  {
    slug: "popcorn-air-popped",
    related_food_slugs: ["white-rice-cooked", "oatmeal-plain-cooked", "bread-plain-white", "sweet-potato"],
  },
  {
    slug: "pork-lean-cooked",
    related_food_slugs: ["cooked-beef", "cooked-chicken", "lamb-cooked", "bacon-sausage"],
  },
  {
    slug: "potato-raw-green",
    related_food_slugs: ["tomato-green-plant", "mushroom-wild", "onion", "sweet-potato"],
  },
  {
    slug: "pumpkin",
    related_food_slugs: ["sweet-potato", "carrot", "zucchini", "corn-cob"],
  },
  {
    slug: "raspberries",
    related_food_slugs: ["blackberries", "blueberries", "strawberries", "cranberries"],
  },
  {
    slug: "raw-fish",
    related_food_slugs: ["cooked-salmon", "sardines-in-water", "tuna-in-water", "cooked-bones"],
  },
  {
    slug: "rhubarb",
    related_food_slugs: ["potato-raw-green", "tomato-green-plant", "mushroom-wild", "spinach"],
  },
  {
    slug: "sardines-in-water",
    related_food_slugs: ["tuna-in-water", "cooked-salmon", "shrimp-cooked", "eggs-cooked"],
  },
  {
    slug: "spinach",
    related_food_slugs: ["lettuce-romaine", "cabbage", "green-beans", "broccoli"],
  },
  {
    slug: "strawberries",
    related_food_slugs: ["blueberries", "raspberries", "blackberries", "cranberries"],
  },
  {
    slug: "sweet-potato",
    related_food_slugs: ["pumpkin", "carrot", "peas", "oatmeal-plain-cooked"],
  },
  {
    slug: "tomato-green-plant",
    related_food_slugs: ["potato-raw-green", "mushroom-wild", "onion", "bell-pepper"],
  },
  {
    slug: "tuna-in-water",
    related_food_slugs: ["sardines-in-water", "cooked-salmon", "shrimp-cooked", "eggs-cooked"],
  },
  {
    slug: "walnuts-black",
    related_food_slugs: ["macadamia-nuts", "almonds", "peanut-butter-xylitol-free", "grapes-raisins"],
  },
  {
    slug: "watermelon",
    related_food_slugs: ["cantaloupe", "mango", "pineapple", "strawberries"],
  },
  {
    slug: "white-rice-cooked",
    related_food_slugs: ["oatmeal-plain-cooked", "bread-plain-white", "popcorn-air-popped", "sweet-potato"],
  },
  {
    slug: "xylitol-birch-sugar",
    related_food_slugs: ["peanut-butter-xylitol-free", "chocolate-dark-milk", "grapes-raisins", "coffee-caffeine"],
  },
  {
    slug: "zucchini",
    related_food_slugs: ["cucumber", "bell-pepper", "sweet-potato", "pumpkin"],
  },
];
