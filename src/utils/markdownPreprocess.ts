const IMAGE_PLACEHOLDER = '/images/gameplay/mw4-gameplay-esp-xylo.webp';

/** Convert [IMAGE: ...] + Alt text lines into markdown images; leave [NEEDS INFO] intact. */
export function preprocessMarkdownBody(body: string): string {
  let out = body.replace(
    /\[IMAGE: [^\]]+\]\r?\nAlt text: ([^\r\n]+)/g,
    `![$1](${IMAGE_PLACEHOLDER})`,
  );
  const homeHero =
    /!\[Modern Warfare 4 gameplay artwork for MW4 cheat software\]\([^)]+\)/;
  if (homeHero.test(out)) {
    out = out.replace(
      homeHero,
      '![Modern Warfare 4 gameplay artwork for MW4 cheat software](/images/hero/mw4-cheat-provider-mark.png)',
    );
  }
  return out;
}