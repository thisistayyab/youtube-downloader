export const SITE_NAME = "YouTube Downloader"

export const SITE_DESCRIPTION =
  "Self-hosted YouTube downloader built with Next.js, yt-dlp, and ffmpeg. Add a password lock, stream files to your device, and delete them after delivery."

export const REPOSITORY_URL =
  "https://github.com/thisistayyab/youtube-downloader"

export const AUTHOR_NAME = "Tayyab Aslam"
export const AUTHOR_URL = "https://github.com/thisistayyab"
export const LICENSE_URL = "https://opensource.org/license/mit"

const FALLBACK_SITE_URL = "http://localhost:3000"

/** Public base URL used for canonical links, Open Graph, robots, and sitemap. */
export function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim() ||
    FALLBACK_SITE_URL

  try {
    return new URL(raw)
  } catch {
    return new URL(FALLBACK_SITE_URL)
  }
}

/**
 * Private deployments stay out of search engines by default.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true at build time to opt in.
 */
export function isIndexingAllowed(): boolean {
  return process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
}
