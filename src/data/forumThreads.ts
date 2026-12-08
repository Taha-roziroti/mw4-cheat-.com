/** Static forum thread slugs (SEO markdown under content/pages/forum-*.md). */
export const FORUM_THREAD_SLUGS = [
  'mw4-cheat-compatibility',
  'mw4-cheat-detection',
  'mw4-cheat-troubleshooting',
] as const;

export type ForumThreadSlug = (typeof FORUM_THREAD_SLUGS)[number];