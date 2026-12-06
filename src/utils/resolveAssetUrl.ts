/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

const SRC_IMAGE_MODULES = import.meta.glob<string>('../assets/images/*', {
  eager: true,
  import: 'default',
});

/**
 * Resolves '/src/assets/images/...' paths via Vite's bundled asset manifest so
 * covers and hero artwork render reliably in both dev and production builds.
 */
export function resolveAssetUrl(url?: string): string | undefined {
  if (!url) return url;
  if (url.startsWith('/src/assets/images/')) {
    const filename = url.slice('/src/assets/images/'.length);
    const resolved = SRC_IMAGE_MODULES[`../assets/images/${filename}`];
    if (resolved) return resolved;
  }
  return url;
}
