export const GAMES_CACHE_NAMESPACES = {
  query: "games:query",
  filters: "games:filters",
  detail: "games:detail"
} as const;

export const GAMES_CACHE_PATTERNS = {
  query: `${GAMES_CACHE_NAMESPACES.query}:*`,
  filters: `${GAMES_CACHE_NAMESPACES.filters}:*`,
  detail: `${GAMES_CACHE_NAMESPACES.detail}:*`
} as const;

export const gameCommentsCacheKey = (slug: string) => `games:comments:${slug}`;
