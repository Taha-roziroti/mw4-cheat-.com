/** Consistent alt strings for branded and blog imagery. */

import { PLACEHOLDER_COPY } from '../data/placeholders';

export const SITE_LOGO_ALT = `${PLACEHOLDER_COPY.siteName} logo`;

export const HERO_BACKGROUND_ALT = '[Image description]';

export function blogFeaturedImageAlt(title: string): string {
  const cleaned = title.replace(/\s+/g, ' ').trim();
  if (cleaned.toLowerCase().includes('esp')) {
    return 'MW4 player ESP showing feature overview placeholder';
  }
  if (cleaned.toLowerCase().includes('ricochet')) {
    return 'Call of Duty RICOCHET anti-cheat information graphic';
  }
  if (cleaned.toLowerCase().includes('setup')) {
    return 'MW4 PC setup requirements and compatibility guide';
  }
  return cleaned
    ? `MW4 aimbot and ESP feature demonstration — ${cleaned}`
    : 'Modern Warfare 4 PC gameplay guide thumbnail';
}