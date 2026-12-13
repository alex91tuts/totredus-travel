// Stable file names for thumbnails generated during the static export.
export function mediaPath(src: string, width: 480 | 960) {
  if (!src.startsWith('/images/')) return src
  return '/media/' + width + '-' + src.slice(8).replace(/[^a-z0-9.-]/gi, '_') + '.webp'
}
