import { visit } from 'unist-util-visit';

const IMAGE_RE = /^\[IMAGE: [^\]]+\]$/;
const ALT_RE = /^Alt text: (.+)$/;

/** Turn [IMAGE: …] + Alt text lines into markdown image nodes at compile time. */
export function remarkContentPlaceholders() {
  return (tree, file) => {
    const path = file.path ?? file.history?.[0] ?? '';
    const isHome = path.includes('home.md');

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
      let src = '/images/showcase/placeholder-16x9.webp';
      if (
        isHome &&
        alt === 'Modern Warfare 4 gameplay artwork for MW4 cheat software'
      ) {
        src = '/images/hero/mw4-cheat-provider-mark-hero-1920.webp';
      }

      parent.children.splice(index, 2, {
        type: 'image',
        url: src,
        alt,
        data: { hProperties: { loading: 'lazy' } },
      });
    });
  };
}