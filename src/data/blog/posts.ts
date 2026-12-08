import type { BlogPostFull } from './types';
import { GAMEPLAY_IMAGES } from '../gameplayImages';

/** Blog index cards mirror content/pages/blog/*.md frontmatter. */
export const blogPosts: BlogPostFull[] = [
  {
    tag: 'Features',
    title: 'MW4 Cheat Features Explained',
    slug: 'mw4-cheat-features',
    image: GAMEPLAY_IMAGES.zadeyoVisuals,
    desc: 'Learn about MW4 cheat features, including aimbot, triggerbot, player ESP, radar and Hajin DMZ loot information.',
    date: '2026-03-01',
    readTime: '9 min read',
    featured: true,
    author: 'Editorial team',
    body: [],
  },
  {
    tag: 'Setup',
    title: 'How to Set Up MW4 Cheats on PC',
    slug: 'mw4-cheat-setup-guide',
    image: GAMEPLAY_IMAGES.zadeyoMisc,
    desc: 'Review the MW4 saved configuration information for 6v6 and DMZ and find the official product setup information.',
    date: '2026-03-04',
    readTime: '8 min read',
    author: 'Editorial team',
    body: [],
  },
  {
    tag: 'ESP',
    title: 'MW4 ESP Explained',
    slug: 'mw4-esp-explained',
    image: GAMEPLAY_IMAGES.espXylo,
    desc: 'Understand MW4 ESP features, including player boxes, skeletons, health, armor, distance and 2D radar.',
    date: '2026-03-07',
    readTime: '8 min read',
    author: 'Editorial team',
    body: [],
  },
  {
    tag: 'Anti-cheat',
    title: 'How RICOCHET Detects Cheats',
    slug: 'mw4-ricochet-detection',
    image: GAMEPLAY_IMAGES.trueFox,
    desc: 'Read information about RICOCHET anti-cheat and Modern Warfare cheat detection.',
    date: '2026-03-10',
    readTime: '7 min read',
    author: 'Editorial team',
    body: [],
  },
];