export interface MarkdownFaqItem {
  q: string;
  a: string;
}

/** Parse `## Questions` blocks with `**Question?**` + answer lines from raw MD bodies. */
export function faqItemsFromMarkdown(body: string): MarkdownFaqItem[] {
  const lines = body.split(/\r?\n/);
  let inSection = false;
  const items: MarkdownFaqItem[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    const trimmed = line.trim();

    if (/^##\s+Questions\b/i.test(trimmed)) {
      inSection = true;
      continue;
    }
    if (inSection && /^##\s+/.test(trimmed)) break;
    if (!inSection) continue;

    const match = trimmed.match(/^\*\*(.+?)\*\*\s*$/);
    if (!match) continue;

    const q = match[1].trim();
    const answerParts: string[] = [];

    for (let j = i + 1; j < lines.length; j++) {
      const next = (lines[j] ?? '').trim();
      if (!next) {
        if (answerParts.length) {
          i = j;
          break;
        }
        continue;
      }
      if (/^\*\*.+\*\*/.test(next) || /^##\s+/.test(next)) {
        i = j - 1;
        break;
      }
      answerParts.push(next.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'));
      i = j;
    }

    if (q && answerParts.length) {
      items.push({ q, a: answerParts.join(' ').replace(/\s+/g, ' ').trim() });
    }
  }

  return items;
}

/** Parse `### N. Question?` blocks from raw MD bodies (e.g. FAQ page). */
export function faqItemsFromNumberedHeadings(body: string): MarkdownFaqItem[] {
  const sections = body.split(/^###\s+\d+\.\s+/m);
  if (sections.length <= 1) return [];

  const items: MarkdownFaqItem[] = [];

  for (let i = 1; i < sections.length; i++) {
    const block = sections[i] ?? '';
    const firstBreak = block.indexOf('\n');
    const q = (firstBreak >= 0 ? block.slice(0, firstBreak) : block).trim();
    let a = (firstBreak >= 0 ? block.slice(firstBreak + 1) : '').trim();
    const nextH2 = a.search(/^##\s/m);
    if (nextH2 >= 0) a = a.slice(0, nextH2).trim();
    a = a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
    if (q && a) items.push({ q, a });
  }

  return items;
}
