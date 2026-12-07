import {
  Bird,
  Cat,
  Dog,
  HeartPulse,
  Plane,
  Salad,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Slim homepage summary of the AI assistants.
 *
 * The homepage only needs the total count and the first 8 cards
 * (slug/name/tagline/icon). Importing the full `@/data/ai-assistants`
 * module there pulled every assistant's system prompt and FAQs
 * (~99 KB) into the homepage bundle, hurting LCP/TBT on mobile.
 *
 * KEEP IN SYNC with `src/data/ai-assistants.ts`: if assistants are
 * added/removed or the first 8 change, update this file too.
 */
export const AI_ASSISTANTS_COUNT = 24;

export interface FeaturedAiAssistant {
  slug: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
}

export const FEATURED_AI_ASSISTANTS: FeaturedAiAssistant[] = [
  { slug: "care", name: "AI Pet Care Assistant", tagline: "Everyday care, gently guided.", icon: HeartPulse },
  { slug: "names", name: "AI Pet Name Generator", tagline: "Names with meaning and vibe.", icon: Sparkles },
  { slug: "food", name: "AI Food Advisor", tagline: "Is it safe? Ask first.", icon: Salad },
  { slug: "dog-training", name: "AI Dog Trainer", tagline: "Kind, science-backed training.", icon: Dog },
  { slug: "cat-training", name: "AI Cat Trainer", tagline: "Yes, cats can be trained.", icon: Cat },
  { slug: "breed", name: "AI Breed Advisor", tagline: "Find your perfect match.", icon: Bird },
  { slug: "grooming", name: "AI Grooming Advisor", tagline: "Coat, nails, teeth, ears.", icon: Scissors },
  { slug: "travel", name: "AI Travel Advisor", tagline: "Adventures, planned safely.", icon: Plane },
];
