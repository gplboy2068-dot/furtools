/**
 * Shared related-links engine for blog posts (GSC interlinking, phase 2 — C1).
 *
 * Pure, SSR-safe functions: no I/O, no `window`/`document`, deterministic
 * ordering (score desc, slug asc as tie-break) so server and client render
 * identical sections.
 *
 * Matching, in priority order:
 *   1. Curated overrides (src/data/related-overrides.ts) — always first.
 *   2. Tag overlap (exact normalised tag match), then normalised category
 *      match, then title/keyword token overlap.
 *   3. Self excluded; hard cap of 4 guides + 4 tools per post.
 *
 * Anchor text is always the target's natural title: the static pool title
 * (guides) / tool name (tools) when the slug resolves, otherwise the
 * explicit override title (which is how DB-only posts, absent from the
 * static pool, can still be link targets).
 */

export interface RelatedLink {
  slug: string;
  title: string;
}

export interface RelatedPostInput {
  slug: string;
  title: string;
  /** Free-text category (45 distinct values in static data) or null. */
  category: string | null;
  tags: string[];
}

export interface RelatedToolInput {
  slug: string;
  name: string;
  category: string;
  keywords: string[];
}

export interface RelatedOverrides {
  guides?: RelatedLink[];
  tools?: RelatedLink[];
}

export const MAX_RELATED_GUIDES = 4;
export const MAX_RELATED_TOOLS = 4;

/** Words too generic to count as a topical signal. */
const STOPWORDS = new Set([
  "the", "and", "for", "with", "your", "you", "how", "what", "when", "why",
  "pet", "pets", "care", "guide", "complete", "best", "top", "new", "using",
  "use", "uses", "into", "from", "about", "after", "before", "over", "under",
  "health", "safety", "signs", "causes", "tips", "ways", "everything",
]);

/** Lowercase, strip punctuation, collapse whitespace. */
function norm(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}

/** Distinctive word tokens (len > 2, not a stopword). */
function tokens(value: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const w of norm(value).split(" ")) {
    if (w.length > 2 && !STOPWORDS.has(w) && !seen.has(w)) {
      seen.add(w);
      out.push(w);
    }
  }
  return out;
}

function tokenSet(...texts: (string | null | undefined)[]): Set<string> {
  const set = new Set<string>();
  for (const t of texts) {
    if (t) for (const w of tokens(t)) set.add(w);
  }
  return set;
}

function sharedCount(a: Set<string>, b: Set<string>): number {
  let n = 0;
  for (const w of a) if (b.has(w)) n++;
  return n;
}

/**
 * Species families inferred from a post's title/tags/category. A post can
 * belong to several (e.g. a general health guide mentioning dogs and cats).
 * Tool categories use the same vocabulary ("dogs" | "cats" | ... | "farm" |
 * "general"), so a tool whose category is in this set is topically in-family.
 */
const SPECIES_KEYWORDS: Record<string, string[]> = {
  dogs: ["dog", "dogs", "canine", "puppy", "puppies"],
  cats: ["cat", "cats", "feline", "kitten", "kittens"],
  birds: ["bird", "birds", "parrot", "avian", "aviary", "duck", "waterfowl", "budgie", "cockatiel"],
  fish: ["fish", "aquarium", "aquatic", "axolotl", "goldfish"],
  "small-pets": ["hamster", "hedgehog", "ferret", "chinchilla", "rabbit", "guinea", "glider", "gerbil", "mouse", "mice", "rat", "bunny"],
  reptiles: ["reptile", "reptiles", "tortoise", "turtle", "snake", "lizard", "chameleon", "tarantula", "arachnid", "invertebrate", "gecko", "python", "boa"],
  horses: ["horse", "horses", "equine", "hoof", "pony", "farrier"],
  farm: ["farm", "goat", "goats", "sheep", "chicken", "chickens", "poultry", "coop", "livestock", "cow", "cattle", "dairy", "quail", "herd"],
};

export function inferPostSpecies(post: RelatedPostInput): Set<string> {
  const haystack = norm([post.title, post.category ?? "", post.tags.join(" ")].join(" "));
  const found = new Set<string>();
  for (const [species, words] of Object.entries(SPECIES_KEYWORDS)) {
    for (const w of words) {
      if (haystack.split(" ").includes(w)) {
        found.add(species);
        break;
      }
    }
  }
  return found;
}

function scoreGuide(post: RelatedPostInput, cand: RelatedPostInput): number {
  let score = 0;
  const postTags = new Set(post.tags.map(norm).filter(Boolean));
  const candTags = new Set(cand.tags.map(norm).filter(Boolean));
  let exactTagOverlap = 0;
  for (const t of postTags) if (candTags.has(t)) exactTagOverlap++;
  score += Math.min(exactTagOverlap, 3) * 3;

  // Tag-phrase token overlap (catches near-miss tags, e.g. "dog dental
  // care" vs "dog dental treats").
  const postTagTokens = tokenSet(...post.tags);
  const candTagTokens = tokenSet(...cand.tags);
  score += Math.min(sharedCount(postTagTokens, candTagTokens), 3);

  // Category: exact normalised match wins; otherwise distinctive shared words.
  const postCat = norm(post.category ?? "");
  const candCat = norm(cand.category ?? "");
  if (postCat && postCat === candCat) {
    score += 4;
  } else if (postCat && candCat) {
    score += Math.min(sharedCount(tokenSet(post.category), tokenSet(cand.category)), 2);
  }

  // Title keyword overlap.
  score += Math.min(sharedCount(tokenSet(post.title), tokenSet(cand.title)), 3);
  return score;
}

function scoreTool(post: RelatedPostInput, tool: RelatedToolInput, postTokens: Set<string>, species: Set<string>): number {
  let score = 0;
  const postTags = new Set(post.tags.map(norm).filter(Boolean));

  // Tool keywords vs post tags / post vocabulary.
  let keywordScore = 0;
  for (const kw of tool.keywords) {
    const nkw = norm(kw);
    if (nkw && postTags.has(nkw)) {
      keywordScore += 4;
    } else {
      const kwTokens = tokens(kw);
      if (kwTokens.length > 0) {
        if (kwTokens.every((w) => postTokens.has(w))) {
          keywordScore += 2;
        } else {
          keywordScore += Math.min(kwTokens.filter((w) => postTokens.has(w)).length, 2);
        }
      }
    }
  }
  score += Math.min(keywordScore, 10);

  // Same species family (tool category vocabulary matches post species).
  if (species.has(tool.category)) score += 4;

  // Tool name vs post vocabulary.
  score += Math.min(sharedCount(tokenSet(tool.name), postTokens), 2);
  return score;
}

/**
 * Related blog guides for a post. Override guides first (in listed order),
 * then engine-ranked static posts to fill up to `limit`.
 */
export function getRelatedGuides(
  post: RelatedPostInput,
  allPosts: RelatedPostInput[],
  overrides?: RelatedOverrides,
  limit: number = MAX_RELATED_GUIDES,
): RelatedLink[] {
  const out: RelatedLink[] = [];
  const seen = new Set<string>([post.slug]);
  const bySlug = new Map(allPosts.map((p) => [p.slug, p]));

  for (const o of overrides?.guides ?? []) {
    if (out.length >= limit) break;
    if (!o.slug || seen.has(o.slug) || o.slug === post.slug) continue;
    seen.add(o.slug);
    const resolved = bySlug.get(o.slug);
    out.push({ slug: o.slug, title: resolved ? resolved.title : o.title });
  }
  if (out.length >= limit) return out;

  const postSpecies = inferPostSpecies(post);
  const ranked = allPosts
    .filter((c) => c.slug !== post.slug)
    .map((c) => ({ item: c, score: scoreGuide(post, c) }))
    .sort((a, b) => b.score - a.score || a.item.slug.localeCompare(b.item.slug));
  // First pass: genuinely scored candidates.
  for (const { item: cand, score } of ranked) {
    if (out.length >= limit) break;
    if (seen.has(cand.slug)) continue;
    if (score <= 0) continue;
    seen.add(cand.slug);
    out.push({ slug: cand.slug, title: cand.title });
  }
  // Second pass: only same-category / same-species fillers, never a random post.
  for (const { item: cand } of ranked) {
    if (out.length >= limit) break;
    if (seen.has(cand.slug)) continue;
    const sameCategory =
      post.category != null && cand.category != null && norm(post.category) === norm(cand.category);
    const sameSpecies = inferPostSpecies(cand);
    let overlap = false;
    for (const s of postSpecies) if (sameSpecies.has(s)) overlap = true;
    if (!sameCategory && !overlap) continue;
    seen.add(cand.slug);
    out.push({ slug: cand.slug, title: cand.title });
  }
  return out;
}

/**
 * Related tools for a post. Override tools first (in listed order), then
 * engine-ranked tools to fill up to `limit`.
 */
export function getRelatedTools(
  post: RelatedPostInput,
  allTools: RelatedToolInput[],
  overrides?: RelatedOverrides,
  limit: number = MAX_RELATED_TOOLS,
): RelatedLink[] {
  const out: RelatedLink[] = [];
  const seen = new Set<string>();
  const bySlug = new Map(allTools.map((t) => [t.slug, t]));

  for (const o of overrides?.tools ?? []) {
    if (out.length >= limit) break;
    if (!o.slug || seen.has(o.slug)) continue;
    const resolved = bySlug.get(o.slug);
    if (!resolved) continue; // never link to a tool slug that does not exist
    seen.add(o.slug);
    out.push({ slug: o.slug, title: resolved.name });
  }
  if (out.length >= limit) return out;

  const postTokens = tokenSet(post.title, post.category ?? "", ...post.tags);
  const species = inferPostSpecies(post);
  const ranked = allTools
    .map((t) => ({ item: t, score: scoreTool(post, t, postTokens, species) }))
    .sort((a, b) => b.score - a.score || a.item.slug.localeCompare(b.item.slug));
  for (const { item: tool, score } of ranked) {
    if (out.length >= limit) break;
    if (seen.has(tool.slug)) continue;
    if (score <= 0) continue;
    seen.add(tool.slug);
    out.push({ slug: tool.slug, title: tool.name });
  }
  // Second pass: same-species fillers only.
  for (const { item: tool } of ranked) {
    if (out.length >= limit) break;
    if (seen.has(tool.slug)) continue;
    if (!species.has(tool.category)) continue;
    seen.add(tool.slug);
    out.push({ slug: tool.slug, title: tool.name });
  }
  return out;
}
