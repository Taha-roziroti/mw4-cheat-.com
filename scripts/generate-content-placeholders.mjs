import fs from 'node:fs';
import path from 'node:path';

/** Neutral marketing routes — same slugs in main site and Website_Template where applicable. */
const ROUTES = [
  { file: 'index.md', slug: '/', label: 'Home' },
  { file: 'feature-a.md', slug: '/feature-a/', label: 'Feature A' },
  { file: 'feature-b.md', slug: '/feature-b/', label: 'Feature B' },
  { file: 'pricing.md', slug: '/pricing/', label: 'Pricing' },
  { file: 'requirements.md', slug: '/requirements/', label: 'Requirements' },
  { file: 'cloud-dma.md', slug: '/cloud-dma/', label: 'Cloud DMA' },
  { file: 'hwid-spoofer.md', slug: '/hwid-spoofer/', label: 'HWID spoofer' },
  { file: 'faq.md', slug: '/faq/', label: 'FAQ' },
  { file: 'about.md', slug: '/about/', label: 'About' },
  { file: 'forum.md', slug: '/forum/', label: 'Forum' },
  { file: 'trainer-alternatives.md', slug: '/trainer-alternatives/', label: 'Trainer alternatives' },
];

const TEMPLATE_ROUTES = [
  ...ROUTES.filter((r) => !['cloud-dma.md', 'hwid-spoofer.md'].includes(r.file)),
  { file: 'addon.md', slug: '/addon/', label: 'Add-on' },
  { file: 'utility.md', slug: '/utility/', label: 'Utility' },
];

function bodyFor(label, slug) {
  const paras = [];
  for (let i = 1; i <= 12; i += 1) {
    paras.push(`[Section paragraph ${i}] Placeholder copy for **${label}** (${slug}). Replace before launch.`);
  }
  return `${paras.join('\n\n')}

## [H2 section title]

[Section paragraph] Supporting detail for ${label}.

### [H3 subsection title]

[Section paragraph] Additional placeholder text for scanners and layout checks.

![[Image description]](/images/showcase/placeholder-16x9.webp)
`;
}

function writeSet(baseDir, routeList) {
  const dir = path.join(baseDir, 'content', 'pages');
  fs.mkdirSync(dir, { recursive: true });
  for (const { file, slug, label } of routeList) {
    const title = `[Page title] ${label} overview | [Site name] placeholder`;
    const description = `[Page description] Summary placeholder for ${label}. Replace with verified marketing copy before you publish this route.`;
    const md = `---
title: "${title}"
description: "${description}"
slug: "${slug}"
---

# [H1 headline] ${label}

${bodyFor(label, slug)}
`;
    fs.writeFileSync(path.join(dir, file), md, 'utf8');
  }
}

const root = process.cwd();
writeSet(root, ROUTES);
writeSet(path.join(root, 'Website_Template'), TEMPLATE_ROUTES);

const legacyNames = ['r6-esp.md', 'r6-aimbot.md', 'r6-cheat-pricing.md', 'r6-cheat-requirements.md'];
for (const name of legacyNames) {
  const p = path.join(root, 'content', 'pages', name);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}
for (const name of [...legacyNames, 'cloud-dma.md', 'hwid-spoofer.md']) {
  const p = path.join(root, 'Website_Template', 'content', 'pages', name);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

console.log('Wrote placeholder markdown for main + Website_Template content/pages.');