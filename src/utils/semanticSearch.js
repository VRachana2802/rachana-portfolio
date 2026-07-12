/**
 * semanticSearch.js
 * ---------------------------------------------------------------------------
 * A small, dependency-free retrieval layer over `SEARCH_ENTRIES` (derived
 * from portfolioData.js). It is intentionally NOT a keyword-equality
 * matcher — it does token overlap + alias/synonym expansion + light
 * stemming, so phrasings like "coding agent", "autonomous coding",
 * "GitHub AI" and "repository AI" all resolve to the same project entry
 * as "AI Software Engineer", without a single hard-coded if/else per
 * project.
 *
 * Why not full vector embeddings? For a portfolio this size, the entire
 * dataset comfortably fits in an LLM context window. So this module's job
 * isn't to be the *only* source of truth for the model — it's to find the
 * most relevant 2-4 entries for the current question so we can send the
 * model a short list of FULL details for the specific things being asked
 * about, on top of a compact summary of everything else. That keeps
 * responses grounded and token usage predictable, while the heavy lifting
 * of actually understanding the question is left to the LLM itself.
 * ---------------------------------------------------------------------------
 */

import { SEARCH_ENTRIES, PROJECTS } from "../data/portfolioData.js";

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
  "of", "in", "on", "at", "to", "for", "and", "or", "but", "with",
  "about", "what", "which", "who", "whom", "this", "that", "these", "those",
  "explain", "tell", "me", "her", "she", "you", "your", "rachana", "does",
  "did", "do", "how", "can", "i", "it", "its", "as", "than", "more",
  "please", "could", "would", "give", "show",
]);

function normalize(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(str) {
  return normalize(str)
    .split(" ")
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

// Very light stemming so "engineering"/"engineer", "systems"/"system" match.
function stem(token) {
  return token
    .replace(/(ing|ers|ies|ing)$/, "")
    .replace(/(es|ed)$/, "")
    .replace(/s$/, "");
}

function tokenSet(str) {
  return new Set(tokenize(str).map(stem));
}

// Pre-compute token sets once (entries + aliases + title), cached on the module.
const INDEX = SEARCH_ENTRIES.map((entry) => {
  const aliasTokens = (entry.aliases || []).map((a) => tokenSet(a));
  const titleTokens = tokenSet(entry.title);
  const bodyTokens = tokenSet(entry.text);
  return { entry, aliasTokens, titleTokens, bodyTokens };
});

function overlapScore(queryTokens, targetSet) {
  if (targetSet.size === 0 || queryTokens.size === 0) return 0;
  let hits = 0;
  for (const t of queryTokens) if (targetSet.has(t)) hits += 1;
  return hits / Math.sqrt(targetSet.size);
}

/**
 * Returns the top-N most relevant search entries for a free-text query.
 * Score blends: exact alias-phrase containment (strongest signal),
 * alias token overlap, title token overlap, and body token overlap.
 */
export function semanticSearch(query, { topN = 4, minScore = 0.15 } = {}) {
  const normalizedQuery = normalize(query);
  const queryTokens = tokenSet(query);

  const scored = INDEX.map(({ entry, aliasTokens, titleTokens, bodyTokens }) => {
    let score = 0;

    // Strongest signal: the raw query contains (or is contained by) a known alias phrase.
    for (const alias of entry.aliases || []) {
      const normAlias = normalize(alias);
      if (!normAlias) continue;
      if (normalizedQuery.includes(normAlias) || normAlias.includes(normalizedQuery)) {
        score += 3;
      }
    }

    // Token overlap against aliases, title, and body (weighted).
    for (const set of aliasTokens) score += 1.5 * overlapScore(queryTokens, set);
    score += 1.2 * overlapScore(queryTokens, titleTokens);
    score += 0.6 * overlapScore(queryTokens, bodyTokens);

    return { entry, score };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored
    .filter((s) => s.score >= minScore)
    .slice(0, topN)
    .map((s) => ({ ...s.entry, score: s.score }));
}

/**
 * Given search results, resolve any `project` entries to their full,
 * detailed project record (overview/problem/solution/features/etc.)
 * so the assistant gets complete information, not just the summary line.
 */
export function resolveFullDetails(searchResults) {
  return searchResults.map((r) => {
    if (r.type === "project") {
      const full = PROJECTS.find((p) => p.slug === r.ref);
      return { ...r, full };
    }
    return r;
  });
}

/**
 * Convenience: run search + resolve in one call.
 */
export function findRelevantContext(query, options) {
  return resolveFullDetails(semanticSearch(query, options));
}
