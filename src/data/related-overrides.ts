/**
 * Curated related-link overrides for blog posts (GSC interlinking, phase 2 — C1).
 *
 * Keyed by source blog slug. Each entry pins the strongest topical targets
 * for that post; the engine in src/lib/related-links.ts puts these first
 * (in listed order) and fills any remaining slots (max 4 guides + 4 tools)
 * from tag/category/title matching.
 *
 * Titles are written out explicitly and must be the target's natural title:
 *  - tools: the tool `name` from src/data/tools.ts (verified against the
 *    2026-12-04 snapshot in gsc-2026-12-04/phase2/c1/tools-snapshot.json).
 *  - guides: the post title from STATIC_BLOG_POSTS, or — for the 12 DB-only
 *    posts, which have no static entry — the live title from /api/blog.
 * The engine resolves a guide title from the static pool when the slug is
 * there, so the explicit title is load-bearing mainly for DB-only targets.
 *
 * Every pair here is genuinely topical: a poison post points at the poison
 * tools, a dental post at the dental tool, a hoof post at hoof tools, and
 * so on. No stuffing — if a post has no strong curated target it is left
 * to the engine.
 */
import type { RelatedOverrides } from "../lib/related-links";

export const RELATED_OVERRIDES: Record<string, RelatedOverrides> = {
  // ── Poisoning cluster (required pairs) ──────────────────────────────
  "xylitol-poisoning-dogs": {
    tools: [
      { slug: "pet-poison-lookup", title: "Pet Poison Lookup Database" },
      { slug: "pet-pill-identifier", title: "Pill Identifier for Pets" },
    ],
    guides: [
      { slug: "toxic-foods-dogs", title: "13 Toxic Foods Dogs Can Never Eat: The Complete Veterinary Toxicology Guide (2026)" },
      { slug: "holiday-foods-dogs-avoid", title: "Holiday Foods Dogs Must Avoid: What's Toxic & What to Do in an Emergency" },
    ],
  },
  "toxic-foods-dogs": {
    tools: [
      { slug: "pet-poison-lookup", title: "Pet Poison Lookup Database" },
      { slug: "dog-chocolate-toxicity-calculator", title: "Dog Chocolate Toxicity Calculator" },
    ],
    guides: [
      { slug: "xylitol-poisoning-dogs", title: "Xylitol Poisoning in Dogs: Toxicology, Lethal Dosages & Emergency Protocol" },
      { slug: "holiday-foods-dogs-avoid", title: "Holiday Foods Dogs Must Avoid: What's Toxic & What to Do in an Emergency" },
    ],
  },
  "lilies-toxic-cats": {
    tools: [{ slug: "pet-poison-lookup", title: "Pet Poison Lookup Database" }],
  },
  "antifreeze-poisoning-pets": {
    tools: [{ slug: "pet-poison-lookup", title: "Pet Poison Lookup Database" }],
    guides: [
      { slug: "xylitol-poisoning-dogs", title: "Xylitol Poisoning in Dogs: Toxicology, Lethal Dosages & Emergency Protocol" },
      { slug: "toxic-foods-dogs", title: "13 Toxic Foods Dogs Can Never Eat: The Complete Veterinary Toxicology Guide (2026)" },
    ],
  },
  "holiday-foods-dogs-avoid": {
    tools: [
      { slug: "pet-poison-lookup", title: "Pet Poison Lookup Database" },
      { slug: "dog-chocolate-toxicity-calculator", title: "Dog Chocolate Toxicity Calculator" },
    ],
    guides: [
      { slug: "toxic-foods-dogs", title: "13 Toxic Foods Dogs Can Never Eat: The Complete Veterinary Toxicology Guide (2026)" },
      { slug: "xylitol-poisoning-dogs", title: "Xylitol Poisoning in Dogs: Toxicology, Lethal Dosages & Emergency Protocol" },
    ],
  },

  // ── Dental / weight / food ──────────────────────────────────────────
  "dog-dental-treats": {
    tools: [{ slug: "dog-dental-care-schedule", title: "Dog Dental Care Schedule" }],
  },
  "pet-weight-loss": {
    tools: [
      { slug: "dog-weight-calculator", title: "Dog Ideal Weight Calculator" },
      { slug: "cat-weight-loss-planner", title: "Cat Weight Loss Planner" },
    ],
  },
  "measure-pet-food": {
    tools: [{ slug: "dog-food-calculator", title: "Dog Food Portion Calculator" }],
  },
  "small-pet-obesity": {
    tools: [
      { slug: "rabbit-hay-portion-calculator", title: "Rabbit Hay Portion Calculator" },
      { slug: "guinea-pig-food-calculator", title: "Guinea Pig Food Calculator" },
    ],
  },

  // ── Puppies / kittens / reproduction ────────────────────────────────
  "puppy-socialization-guide": {
    tools: [
      { slug: "puppy-growth-calculator", title: "Puppy Growth Calculator" },
      { slug: "dog-vaccination-schedule", title: "Dog Vaccination Schedule" },
    ],
  },
  "puppy-first-week-home": {
    tools: [
      { slug: "puppy-growth-calculator", title: "Puppy Growth Calculator" },
      { slug: "puppy-milestone-tracker", title: "Puppy Milestone Tracker" },
      { slug: "dog-vaccination-schedule", title: "Dog Vaccination Schedule" },
      { slug: "dog-collar-size-calculator", title: "Dog Collar Size Calculator" },
    ],
  },
  "puppy-biting-stop": {
    tools: [
      { slug: "recall-training-tracker", title: "Recall Training Tracker" },
      { slug: "reward-schedule-calculator", title: "Reward Schedule Calculator" },
    ],
  },
  "best-puppy-food-2026": {
    tools: [
      { slug: "puppy-growth-calculator", title: "Puppy Growth Calculator" },
      { slug: "dog-food-calculator", title: "Dog Food Portion Calculator" },
    ],
  },
  "kitten-weaning-guide": {
    tools: [
      { slug: "kitten-growth-calculator", title: "Kitten Growth Calculator" },
      { slug: "weaning-schedule", title: "Weaning Schedule (Puppies, Kittens, Rabbits)" },
      { slug: "cat-pregnancy-calculator", title: "Cat Pregnancy Due Date Calculator" },
      { slug: "pregnancy-calendar", title: "Pregnancy Calendar (Species-Specific)" },
    ],
  },
  "dog-heat-cycle-guide": {
    tools: [
      { slug: "dog-heat-cycle-tracker", title: "Dog Heat Cycle Tracker" },
      { slug: "heat-cycle-tracker", title: "Heat Cycle Tracker (Dog, Cat, Rabbit)" },
      { slug: "dog-pregnancy-calculator", title: "Dog Pregnancy Due Date Calculator" },
      { slug: "litter-size-predictor", title: "Litter Size Predictor" },
    ],
  },

  // ── Behaviour / training ────────────────────────────────────────────
  "dog-separation-anxiety-fix": {
    tools: [
      { slug: "crate-training-timeline", title: "Crate Training Timeline" },
      { slug: "barking-log", title: "Barking Log" },
    ],
  },
  "calming-den-setup": {
    tools: [{ slug: "dog-crate-training-schedule", title: "Dog Crate Training Schedule" }],
  },
  "dog-stress-ladder": {
    tools: [{ slug: "aggression-risk-assessment", title: "Aggression Risk Assessment" }],
  },

  // ── Cats ────────────────────────────────────────────────────────────
  "cat-litter-red-flags": {
    tools: [
      { slug: "cat-litter-box-count-calculator", title: "Cat Litter Box Count Calculator" },
      { slug: "cat-litter-calculator", title: "Cat Litter Calculator" },
    ],
  },
  "cat-litter-box-location": {
    tools: [
      { slug: "cat-litter-box-count-calculator", title: "Cat Litter Box Count Calculator" },
      { slug: "cat-litter-calculator", title: "Cat Litter Calculator" },
    ],
  },
  "cat-scratching-furniture-stop": {
    tools: [{ slug: "cat-scratching-post-selector", title: "Cat Scratching Post Selector" }],
  },
  "senior-cat-care-checklist": {
    tools: [
      { slug: "cat-life-expectancy-calculator", title: "Cat Life Expectancy Calculator" },
      { slug: "cat-bmi-calculator", title: "Cat BMI & Body Condition Calculator" },
      { slug: "cat-vaccination-schedule", title: "Cat Vaccination Schedule" },
    ],
  },
  "senior-pet-signs": {
    tools: [
      { slug: "dog-lifespan-calculator", title: "Dog Lifespan Calculator" },
      { slug: "cat-life-expectancy-calculator", title: "Cat Life Expectancy Calculator" },
      { slug: "pet-age-estimator-photo", title: "Pet Age Estimator from Photo" },
    ],
  },
  "cat-grooming-by-coat": {
    tools: [{ slug: "pet-grooming-cost-estimator", title: "Pet Grooming Cost Estimator" }],
  },
  "happy-cat-signs": {
    tools: [{ slug: "cat-play-time-calculator", title: "Cat Play Time Calculator" }],
  },
  "mixed-breed-cats": {
    tools: [
      { slug: "pet-breed-identifier", title: "Pet Breed Identifier (Photo Upload)" },
      { slug: "genetic-diversity-calculator", title: "Genetic Diversity / COI Calculator" },
      { slug: "cat-name-generator", title: "Cat Name Generator" },
      { slug: "pet-name-meaning-lookup", title: "Pet Name Meaning Lookup" },
    ],
  },

  // ── Breeds / genetics ───────────────────────────────────────────────
  "dog-dna-tests-explained": {
    tools: [
      { slug: "pet-breed-identifier", title: "Pet Breed Identifier (Photo Upload)" },
      { slug: "genetic-diversity-calculator", title: "Genetic Diversity / COI Calculator" },
    ],
  },
  "primitive-dog-breeds": {
    tools: [
      { slug: "pet-breed-identifier", title: "Pet Breed Identifier (Photo Upload)" },
      { slug: "dog-wolf-coyote-identifier", title: "Dog vs Wolf vs Coyote Identifier" },
    ],
  },
  "shelter-breed-labels": {
    tools: [{ slug: "pet-breed-identifier", title: "Pet Breed Identifier (Photo Upload)" }],
  },

  // ── Heat / cold / paws ──────────────────────────────────────────────
  "heatstroke-signs-dogs": {
    tools: [{ slug: "paw-pad-temperature-checker", title: "Paw Pad Temperature Checker" }],
  },
  "summer-safety-dogs": {
    tools: [
      { slug: "paw-pad-temperature-checker", title: "Paw Pad Temperature Checker" },
      { slug: "dog-swim-time-calculator", title: "Dog Swim Time Calculator" },
      { slug: "dog-exercise-needs-calculator", title: "Dog Exercise Needs Calculator" },
    ],
  },
  "best-summer-dog-boots": {
    tools: [{ slug: "paw-pad-temperature-checker", title: "Paw Pad Temperature Checker" }],
  },
  "paw-balms-cold-weather": {
    tools: [
      { slug: "cold-weather-safety-score", title: "Cold Weather Safety Score" },
      { slug: "paw-pad-temperature-checker", title: "Paw Pad Temperature Checker" },
    ],
  },
  "winter-care-senior-dogs": {
    tools: [{ slug: "cold-weather-safety-score", title: "Cold Weather Safety Score" }],
  },

  // ── Aquatics ────────────────────────────────────────────────────────
  "cold-water-aquarium-setup": {
    tools: [
      { slug: "axolotl-tank-size-calculator", title: "Axolotl Tank Size Calculator" },
      { slug: "axolotl-tank-temperature-calculator", title: "Axolotl Tank Temperature Checker" },
      { slug: "aquarium-lighting-calculator", title: "Aquarium Lighting Calculator" },
      { slug: "fish-tank-cost-calculator", title: "Aquarium Startup Cost Calculator" },
    ],
  },
  "freshwater-fish-diseases": {
    tools: [
      { slug: "fish-medication-dose", title: "Fish Medication Dose Calculator" },
      { slug: "fish-food-calculator", title: "Fish Feeding Calculator" },
    ],
  },
  "aquatic-turtle-setup": {
    tools: [{ slug: "aquarium-heater-wattage-calculator", title: "Aquarium Heater Wattage Calculator" }],
  },
  "aquarium-water-testing": {
    tools: [{ slug: "fish-name-generator", title: "Fish Name Generator" }],
  },

  // ── Reptiles / exotics ──────────────────────────────────────────────
  "reptile-lighting-guide": {
    tools: [{ slug: "turtle-basking-time-calculator", title: "Turtle Basking Time Calculator" }],
  },
  "beginner-tarantula-species": {
    tools: [
      { slug: "tarantula-enclosure-size-calculator", title: "Tarantula Enclosure Size Calculator" },
      { slug: "tarantula-feeding-schedule", title: "Tarantula Feeding Schedule" },
    ],
  },
  "tarantula-moult-cycle": {
    tools: [{ slug: "tarantula-feeding-schedule", title: "Tarantula Feeding Schedule" }],
  },
  "rehousing-a-tarantula": {
    tools: [{ slug: "tarantula-enclosure-size-calculator", title: "Tarantula Enclosure Size Calculator" }],
  },
  "hedgehog-enclosure-setup": {
    tools: [
      { slug: "hedgehog-wheel-size-calculator", title: "Hedgehog Wheel Size Calculator" },
      { slug: "hedgehog-diet-calculator", title: "Hedgehog Diet Calculator" },
      { slug: "hamster-cage-size-calculator", title: "Hamster Cage Size Calculator" },
    ],
  },
  "chinchilla-care-essentials": {
    tools: [{ slug: "chinchilla-cage-size-calculator", title: "Chinchilla Cage Size Calculator" }],
  },
  "nocturnal-pet-enrichment": {
    tools: [
      { slug: "sugar-glider-cage-size-calculator", title: "Sugar Glider Cage Size Calculator" },
      { slug: "hedgehog-wheel-size-calculator", title: "Hedgehog Wheel Size Calculator" },
      { slug: "hamster-lifespan-estimator", title: "Hamster Lifespan Estimator" },
    ],
  },

  // ── Hooves / farm ───────────────────────────────────────────────────
  "goat-hoof-care": {
    tools: [{ slug: "goat-hoof-trim-reminder", title: "Goat Hoof Trim Reminder" }],
  },
  "hoof-balance-guide": {
    tools: [{ slug: "horse-hoof-trimming-schedule", title: "Horse Hoof Trimming Schedule" }],
  },
  "hoof-nutrition": {
    tools: [
      { slug: "horse-feed-calculator", title: "Horse Feed Calculator" },
      { slug: "horse-supplement-cost", title: "Horse Supplement Cost Calculator" },
    ],
  },
  "hoof-rot-prevention": {
    tools: [{ slug: "goat-hoof-trim-reminder", title: "Goat Hoof Trim Reminder" }],
  },
  "barefoot-transition": {
    tools: [
      { slug: "horse-hoof-trimming-schedule", title: "Horse Hoof Trimming Schedule" },
      { slug: "horse-name-generator", title: "Horse Name Generator" },
    ],
  },
  "raising-coturnix-quail": {
    tools: [{ slug: "quail-coop-size-calculator", title: "Quail Coop Size Calculator" }],
  },
  "predator-proof-coop": {
    tools: [{ slug: "quail-coop-size-calculator", title: "Quail Coop Size Calculator" }],
  },
  "small-dairy-herd": {
    tools: [
      { slug: "goat-water-calculator", title: "Goat Water Calculator" },
      { slug: "sheep-feed-calculator", title: "Sheep Feed Calculator" },
    ],
  },

  // ── Birds / skin ────────────────────────────────────────────────────
  "backyard-birding": {
    tools: [{ slug: "bird-seed-portion-calculator", title: "Bird Seed Portion Calculator" }],
  },
  "parrot-harness-training": {
    tools: [{ slug: "bird-flight-space-calculator", title: "Bird Flight Space Calculator" }],
  },
  "poop-chart-guide": {
    tools: [{ slug: "dog-poop-bag-calculator", title: "Dog Poop Bag Calculator" }],
  },
  "hot-spots-guide": {
    tools: [{ slug: "dog-bath-frequency-calculator", title: "Dog Bath Frequency Calculator" }],
  },
  "pet-itch-guide": {
    tools: [
      { slug: "dog-benadryl-dose-calculator", title: "Dog Benadryl Dose Calculator" },
      { slug: "pet-medication-calculator", title: "Pet Medication Dose Calculator" },
    ],
  },
  "shy-cat-settling-in": {
    tools: [{ slug: "cat-catio-size-calculator", title: "Catio Size Calculator" }],
  },
};
