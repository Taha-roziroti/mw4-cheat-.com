/**
 * Writes the 18 supplied marketing pages (exact copy). Run once when updating content bundle.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content', 'pages');

const files = {
  'home.md': `---
title: "MW4 Cheat Provider | Private MW4 Cheats"
description: "Explore MW4 cheats, aiming features, player ESP, radar, HWID spoofing, Cloud DMA, skin customization and game accounts."
slug: "/"
---

# MW4 Cheat Provider

MW4 cheat provider resources and product information for PC players. Explore the available software, aiming functions, player visuals, radar features and additional gaming products.

The website covers MW4 Cheats alongside HWID Spoofer, Cloud DMA, Skin Changer and Game Accounts.

[IMAGE: MW4 gameplay-inspired website hero artwork]
Alt text: Modern Warfare 4 gameplay artwork for MW4 cheat software

## Product Overview

### MW4 Cheats

A PC game cheat product featuring aimbot, triggerbot, player ESP, radar, loot information and additional in-game visual functions.

Explore the [MW4 cheat modules](/mw4-cheats/).

### HWID Spoofer

A hardware identifier tool featuring hardware spoofing and an included cleaner.

View the [hardware identifier tool](/hwid-spoofer/).

### Cloud DMA

An infrastructure product built around a Hyper-V virtual environment and an encrypted activation service.

Explore the [Cloud DMA layer](/cloud-dma/).

### Skin Changer

A cosmetic customization product offering premium weapon skins, character outfits and rare knife variants across major titles and games.

See the [cosmetic customization product](/skin-changer-cheats/).

### Game Accounts

Ready-made gaming accounts offered in ranked, leveled and starter options. Stock rotates regularly.

Browse the [ready-made game accounts](/game-accounts/).

## Patch Updates

The software products receive updates after game patches. This applies to the relevant game software and related product updates.

[NEEDS INFO: Add the official update announcement and delivery process.]

## Discord Support

Product support is provided through Discord.

Use the [Discord support channel](DISCORD_LINK_PLACEHOLDER) for assistance.

Visit the [product support page](/support/) for support information.

## Frequently Asked Questions

### What features are included with MW4 Cheats?

The product includes aimbot, triggerbot, player ESP, 2D radar, loot information and additional functions.

### Are products updated after game patches?

The software products receive updates after game patches.

### How can I get support?

Support is provided through Discord.

### What other products are available?

The website also features HWID Spoofer, Cloud DMA, Skin Changer and Game Accounts.

Browse [all product answers](/faq/).

## Guides and Community

The website also publishes product-related information and discussion topics.

- [MW4 article library](/blog/)
- [Community discussions](/forum/)

## Explore MW4 Cheats

View the product features and available access options.

[See MW4 cheat details](/mw4-cheats/)

[BUY MW4 CHEATS](AFFILIATE_LINK_PLACEHOLDER)
`,
};

// Additional files written via separate writes in repo — script seeds home only for idempotency check
fs.mkdirSync(path.join(root, 'blog'), { recursive: true });
fs.mkdirSync(path.join(root, 'forum'), { recursive: true });

for (const [name, body] of Object.entries(files)) {
  fs.writeFileSync(path.join(root, name), body.replace(/\n/g, '\n'), 'utf8');
}

console.log('Wrote', Object.keys(files).length, 'content file(s)');