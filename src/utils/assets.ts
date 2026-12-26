import type { ImageMetadata } from 'astro';

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/**/*.{jpg,jpeg,png,webp}',
  { eager: true }
);

const imageMap = new Map<string, ImageMetadata>();

for (const [fullPath, mod] of Object.entries(imageModules)) {
  const marker = '/assets/images/';
  const idx = fullPath.indexOf(marker);
  if (idx !== -1) {
    const relKey = fullPath.slice(idx + marker.length);
    imageMap.set(relKey, mod.default);
  }
}

/** Resolve a relative image path from src/content/*.json to imported ImageMetadata. */
export function resolveImage(relativePath: string | null | undefined): ImageMetadata | null {
  if (!relativePath) return null;
  return imageMap.get(relativePath) ?? null;
}
