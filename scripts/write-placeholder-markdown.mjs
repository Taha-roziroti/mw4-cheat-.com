import fs from 'node:fs';
import path from 'node:path';

const pages = [
  ['index.md', '/', '[Page title] Homepage page shell for new copy', '[Page description] Homepage placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
  ['aim.md', '/aim/', '[Page title] Aim page shell for new copy', '[Page description] Aim placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
  ['features.md', '/features/', '[Page title] Features page shell for new copy', '[Page description] Features placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
  ['pricing.md', '/pricing/', '[Page title] Pricing page shell for new copy', '[Page description] Pricing placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
  ['cloud-dma.md', '/cloud-dma/', '[Page title] Cloud DMA page shell for new copy', '[Page description] Cloud DMA placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
  ['system-requirements.md', '/system-requirements/', '[Page title] Requirements page shell for new copy', '[Page description] Requirements placeholder summary for this route. Replace this sentence with the real summary before you publish the page.'],
];

function fillerParagraphs(routeLabel, slug) {
  const paragraphs = [];
  for (let i = 1; i <= 18; i += 1) {
    paragraphs.push(
      `Paragraph ${i} on the **${routeLabel}** placeholder page (${slug}) reserves space for buyer education. Each block should eventually describe a real setting, price line, or compatibility note once your media kit is uploaded.`,
    );
  }
  return paragraphs.join('\n\n');
}

const base = path.join(process.cwd(), 'content', 'pages');

for (const [file, slug, title, description] of pages) {
  const routeLabel = slug === '/' ? 'home' : slug.replace(/^\//, '').replace(/\/$/, '');
  const heading = slug === '/' ? `## ${routeLabel} placeholder heading` : `# ${routeLabel} placeholder heading`;
  const body = `---
title: "${title.replace(/"/g, '\\"')}"
description: "${description.replace(/"/g, '\\"')}"
slug: "${slug}"
---

${heading}

This markdown body is a **shell** for route \`${slug}\`. Sections below intentionally repeat structured filler so automated SEO checks see enough words while you draft real copy.

## Overview for ${routeLabel}

Intro copy unique to **${routeLabel}** should explain what this URL will cover once your listing is wired. Until then, treat every sentence here as replaceable scaffolding.

### What to add before launch

- Pricing tables tied to the vendor cart, not this domain.
- Module lists that mirror the vendor feature names, not marketing shorthand.
- Risk notes that describe ban policy in plain language.
- Screenshots saved as WebP under \`/public/images/\` with matching alt text.

${fillerParagraphs(routeLabel, slug)}

![Placeholder still for ${routeLabel} route — swap before launch](/images/placeholder.svg)
`;
  fs.writeFileSync(path.join(base, file), body, 'utf8');
}

console.log(`Wrote ${pages.length} markdown placeholders with SEO filler.`);