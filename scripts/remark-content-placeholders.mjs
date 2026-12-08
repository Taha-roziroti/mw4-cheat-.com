import { visit } from 'unist-util-visit';

const IMAGE_RE = /^\[IMAGE: [^\]]+\]$/;
const ALT_RE = /^Alt text: (.+)$/;

const DEFAULT_GAMEPLAY = '/images/gameplay/mw4-gameplay-esp-xylo.webp';

/** Map content file path fragments to supplied gameplay/menu screenshots. */
function imageForContentPath(filePath) {
  const p = filePath.replace(/\\/g, '/');
  if (p.includes('game-accounts')) return '/images/gameplay/mw4-gameplay-anyway.webp';
  if (p.includes('hwid-spoofer')) return '/images/gameplay/mw4-zadeyo-misc-menu.webp';
  if (p.includes('cloud-dma')) return '/images/gameplay/mw4-gameplay-true-fox.webp';
  if (p.includes('skin-changer')) return '/images/gameplay/mw4-gameplay-xylo-2.webp';
  if (p.includes('mw4-cheats')) return DEFAULT_GAMEPLAY;
  if (p.includes('faq.md')) return '/images/gameplay/mw4-zadeyo-visuals-menu.webp';
  if (p.includes('support.md')) return '/images/gameplay/mw4-zadeyo-aimbot-menu.webp';
  if (p.includes('blog/mw4-cheat-features')) return '/images/gameplay/mw4-zadeyo-visuals-menu.webp';
  if (p.includes('blog/mw4-cheat-setup-guide')) return '/images/gameplay/mw4-zadeyo-misc-menu.webp';
  if (p.includes('blog/mw4-esp-explained')) return '/images/gameplay/mw4-gameplay-esp-xylo.webp';
  if (p.includes('blog/mw4-ricochet-detection')) return '/images/gameplay/mw4-gameplay-true-fox.webp';
  if (p.includes('forum/')) return '/images/gameplay/mw4-gameplay-anyway.webp';
  if (p.includes('blog.md')) return '/images/gameplay/mw4-zadeyo-visuals-menu.webp';
  if (p.includes('forum.md')) return '/images/gameplay/mw4-gameplay-true-fox.webp';
  return DEFAULT_GAMEPLAY;
}

/** Turn [IMAGE: …] + Alt text lines into markdown image nodes at compile time. */
export function remarkContentPlaceholders() {
  return (tree, file) => {
    const path = file.path ?? file.history?.[0] ?? '';

    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index === undefined || node.children?.length !== 1) return;
      const child = node.children[0];
      if (child.type !== 'text') return;
      const line = child.value.trim();
      if (!IMAGE_RE.test(line)) return;

      const next = parent.children[index + 1];
      if (!next || next.type !== 'paragraph' || next.children?.length !== 1) return;
      const altChild = next.children[0];
      if (altChild.type !== 'text') return;
      const altMatch = altChild.value.trim().match(ALT_RE);
      if (!altMatch) return;

      const alt = altMatch[1];
      const src = imageForContentPath(path);

      parent.children.splice(index, 2, {
        type: 'image',
        url: src,
        alt,
        data: { hProperties: { loading: 'lazy' } },
      });
    });
  };
}