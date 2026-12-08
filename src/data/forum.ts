export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

export const forumCategories = [
  { name: 'General', tone: 'purple', icon: 'users' },
  { name: 'Guides', tone: 'blue', icon: 'navBlog' },
  { name: 'Updates', tone: 'orange', icon: 'refresh' },
  { name: 'Community', tone: 'green', icon: 'messageCircle' },
] as const;

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((p) => p.slug === slug);
}

export const forumPosts: ForumPost[] = [
  {
    slug: 'mw4-cheat-compatibility',
    category: 'Guides',
    categoryTone: 'blue',
    title: 'MW4 Cheats Compatibility: PC Requirements Discussion',
    excerpt:
      'Discuss Windows 10 and 11 requirements, HVCI, TPM, Secure Boot, and supported PC configurations.',
    author: 'Moderator',
    age: '1d ago',
    commentsCount: 2,
    upvotes: 0,
    flair: 'Compatibility',
    body: [
      'Share your Windows version and firmware settings when asking about Modern Warfare 4 third-party software.',
      'See the setup guide and FAQ before posting loader errors.',
    ],
    comments: [],
    sourcePath: '/forum/mw4-cheat-compatibility/',
  },
  {
    slug: 'mw4-cheat-detection',
    category: 'Community',
    categoryTone: 'green',
    title: 'Are MW4 Cheats Detected? Community Discussion',
    excerpt:
      'Discuss RICOCHET updates, account enforcement, and player experiences—without detection-free guarantees.',
    author: 'Moderator',
    age: '1d ago',
    commentsCount: 2,
    upvotes: 0,
    flair: 'Detection',
    body: [
      'Anecdotal reports only—no seller can promise permanent safety.',
      'Link to the RICOCHET guide for official context.',
    ],
    comments: [],
    sourcePath: '/forum/mw4-cheat-detection/',
  },
  {
    slug: 'mw4-cheat-troubleshooting',
    category: 'Guides',
    categoryTone: 'blue',
    title: 'MW4 Cheats Not Working? Troubleshooting Discussion',
    excerpt:
      'Loader problems, compatibility errors, and issues after game updates—share exact error text.',
    author: 'Moderator',
    age: '1d ago',
    commentsCount: 2,
    upvotes: 0,
    flair: 'Support',
    body: [
      'Include your OS build, recent patches, and steps you already tried.',
      'Check the setup guide and compatibility thread first.',
    ],
    comments: [],
    sourcePath: '/forum/mw4-cheat-troubleshooting/',
  },
];