<div align="center">

![YouTube Downloader preview](public/og-image.jpg)

# YouTube Downloader

**A self-hosted YouTube downloader built with Next.js, yt-dlp, and ffmpeg — with an optional passphrase lock for private deployments.**

[![CI](https://github.com/thisistayyab/youtube-downloader/actions/workflows/ci.yml/badge.svg)](https://github.com/thisistayyab/youtube-downloader/actions/workflows/ci.yml)
[![GitHub stars](https://img.shields.io/github/stars/thisistayyab/youtube-downloader?style=for-the-badge&logo=github&label=Stars)](https://github.com/thisistayyab/youtube-downloader/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/thisistayyab/youtube-downloader?style=for-the-badge&logo=github&label=Forks)](https://github.com/thisistayyab/youtube-downloader/forks)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)

[Features](#features) · [Quick start](#quick-start-local) · [Deploy to Render](#deploy-to-render) · [Security](#security-and-privacy) · [Contributing](CONTRIBUTING.md) · [Security policy](SECURITY.md)

</div>

---

## About

**YouTube Downloader** is an open-source, self-hosted web app for downloading YouTube videos and playlists that you own or have permission to save. It gives you a clean browser interface while **yt-dlp** and **ffmpeg** do the work on your own server.

It is built for **private deployment**: set `APP_SECRET` to lock the app behind a passphrase, keep your cookies and environment variables out of the repository, and let the server delete downloaded files after delivery. You can run it locally, on any Node.js host, or on Render with the included Blueprint.

If this project helps you, **star the repo** and **fork it** to build your own private instance.

## Why star and fork this repo?

- **Private-deployment ready.** Optional passphrase lock, protected cookie manager, and noindex-by-default metadata for private instances.
- **Real server-side pipeline.** yt-dlp downloads, ffmpeg merges, and the finished file streams directly to your browser's Downloads folder.
- **Clean by design.** Files are deleted after delivery, with TTL cleanup and stale-directory sweeping.
- **Modern stack.** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and shadcn/ui.
- **Easy to deploy.** One-click Render Blueprint with health checks, binary provisioning, and free-tier defaults.
- **Easy to extend.** Clear `lib/` modules for auth, rate limiting, jobs, SEO, and the yt-dlp runner.
- **MIT licensed.** Fork it, customize it, and self-host it.

## Features

- **Videos and playlists.** Paste a YouTube video, Shorts, or playlist link and fetch metadata and available formats with yt-dlp.
- **Format control.** Presets for MP4/MKV/WebM video and MP3/M4A audio, plus merge, subtitle, metadata, thumbnail, and extra-argument options.
- **Live queue.** Progress, speed, ETA, automatic browser save, retry save, cancel, and remove.
- **Private access.** `APP_SECRET` locks the UI and download APIs behind a 30-day HTTP-only session cookie. `ADMIN_SECRET` protects cookie management actions.
- **Session cookies and proxy.** Update YouTube cookies from the UI, use a `cookies.txt` file, or route yt-dlp through an HTTP/HTTPS proxy.
- **Server guardrails.** Per-IP rate limits, a concurrency cap, blocked dangerous yt-dlp extra arguments, and file-path containment checks.
- **Automatic cleanup.** Delivered files are removed from the server. Undelivered jobs expire after `JOB_TTL_MS`.
- **SEO and social cards.** Open Graph/Twitter metadata, a 1280×640 preview image, web manifest, icons, robots, sitemap, and JSON-LD. Private deployments stay out of search engines unless you opt in.

---

## Legal and personal use

This software is intended for **personal use on servers you control**.

You may use it when:

- You **own** the content (your own uploads, backups of your channel).
- The copyright holder has **given you permission** to download.
- Your use falls under an applicable **legal exception** in your country.

Do not use it to download copyrighted content you have no rights to, to redistribute or sell downloaded media, or to build commercial piracy services.

Also respect the [YouTube Terms of Service](https://www.youtube.com/t/terms) and copyright law in your country. You are responsible for what you download and for who can reach your deployment. Put it behind authentication if it is publicly reachable, and never commit cookies or secrets to Git.

---

## How it works

```text
Browser                              Server (Node.js)
   │  POST /api/info ──────────────────▶  yt-dlp reads metadata + formats
   │  POST /api/download ─────────────▶  job queued → yt-dlp downloads → ffmpeg merges
   │  GET  /api/jobs/:id (poll) ◀──────  progress updates
   │  GET  /api/jobs/:id/file ◀────────  file streamed to your device
   ▼
Browser's Downloads folder           Temp file removed from the server
```

- **Server-side processing.** yt-dlp downloads streams and ffmpeg merges video + audio when needed.
- **Delivery to your device.** When a job completes, the app automatically hands the file to your browser's download manager. A `HEAD` preflight checks the file is ready, then a normal browser download starts (no full-file buffering in memory). A **Save again** button remains in the queue while the file is available.
- **The server stays clean.**
  - After the file finishes streaming, the server deletes the file and removes the job.
  - `DELIVERED_JOB_TTL_MS` (default **15 seconds**) is the fallback cleanup window for delivered jobs.
  - Jobs that are never delivered are deleted after `JOB_TTL_MS` (default **15 minutes**).
  - On startup, stale directories left over from crashes or redeploys are swept automatically.

### Guardrails

| Guard | Local default | Render Blueprint | Env var |
|-------|---------------|------------------|---------|
| Parallel downloads per instance | 2 | 1 | `MAX_CONCURRENT_JOBS` |
| Metadata requests per minute per IP | 30 | 20 | `RATE_LIMIT_INFO_PER_MIN` |
| Download requests per minute per IP | 10 | 6 | `RATE_LIMIT_DOWNLOAD_PER_MIN` |

Rate limits are in-memory (single instance). Exceeding them returns `429` with a `Retry-After` header.

---

## Quick start (local)

**Prerequisites**

- Node.js 20+
- ffmpeg on your PATH ([install guide](https://ffmpeg.org/download.html), or use your package manager)
- yt-dlp — no need to install it yourself; the setup step below fetches it for you

```bash
git clone https://github.com/thisistayyab/youtube-downloader.git
cd youtube-downloader
npm install
npm run setup:binaries   # downloads the standalone yt-dlp into ./bin
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), paste a YouTube URL, pick a format, and download. Completed files land in your browser's Downloads folder automatically.

On Linux you can also skip installing ffmpeg system-wide:

```bash
npm run setup:binaries -- --with-ffmpeg   # static Linux build into ./bin
```

If ffmpeg lives outside your PATH, point `FFMPEG_PATH` at it in `.env.local` (see [Environment variables](#environment-variables)).

To try the private deployment lock locally, copy `.env.example` to `.env.local` and set `APP_SECRET` to a strong passphrase.

---

## Deploy to Render

Render's native Node runtime fits this app well: it provides ffmpeg, and its ephemeral disk is exactly what a delivery buffer needs. [`render.yaml`](render.yaml) is a ready-to-use [Blueprint](https://render.com/docs/blueprint-spec).

### Option A — Blueprint (recommended)

1. Push this repository to GitHub.
2. In the Render dashboard, click **New → Blueprint** and select the repo.
3. Render reads `render.yaml` and proposes the service — click **Apply**.
4. Add `APP_SECRET` (and optionally `ADMIN_SECRET`) in the service's **Environment** settings for a private deployment.
5. Wait for the first build to finish, then open the service URL.

The Blueprint configures:

| Setting | Value |
|---------|-------|
| Runtime | Node (native) |
| Build command | `npm ci && npm run setup:binaries -- --with-ffmpeg && npm run build` |
| Start command | `npm start` |
| Health check | `/api/health` |
| Plan / region | `free` / `oregon` — change in [`render.yaml`](render.yaml) |

### Option B — Manual web service

Create a **Web Service** in the dashboard with the same build command, start command, and health check path. No Docker or additional configuration needed.

### Render notes

- **Private deployment.** Set `APP_SECRET` in the Render dashboard. Leave `NEXT_PUBLIC_ALLOW_INDEXING` unset or `false` so the deployment stays out of search engines.
- **yt-dlp freshness.** The build downloads the latest yt-dlp release into `./bin`. YouTube changes often; if downloads suddenly fail, redeploy to refresh it (`autoDeployTrigger: commit` redeploys on every push).
- **Ephemeral disk.** Files live under `/tmp/youtube-downloader` (`DOWNLOAD_DIR`) and are deleted after delivery. No persistent disk required.
- **Sizing.** 4K merges are CPU-heavy. The free plan (512 MB / shared CPU) is fine for light personal use; scale up for concurrent 4K traffic.
- **Single instance.** The job store and rate limiter are in-memory, so keep the service on one instance.

---

## Environment variables

Local development reads `.env.local` (copy from [`.env.example`](.env.example)). On Render, set overrides in the dashboard or directly in `render.yaml`. Never commit `.env.local`, cookies, or real secrets.

| Variable | Default | Description |
|----------|---------|-------------|
| `APP_SECRET` | unset | Locks the app UI and download APIs behind a passphrase. Recommended for every publicly reachable deployment. |
| `ADMIN_SECRET` | unset | Protects cookie manager POST/DELETE actions. If unset, cookie changes still need the app unlock (open when no lock is set). If only `ADMIN_SECRET` is set, it also locks the app. |
| `NEXT_PUBLIC_SITE_URL` | Render URL or `http://localhost:3000` | Public base URL for canonical links, Open Graph, robots, and sitemap. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | Set to `true` at build time to allow search engine indexing. Private deployments stay `noindex` by default. |
| `YTDLP_PATH` | `./bin/yt-dlp`, then PATH | Full path to the yt-dlp executable |
| `FFMPEG_PATH` | ffmpeg on PATH | Path to the ffmpeg binary or its `bin` folder |
| `COOKIES_PATH` | `./cookies.txt` (if present) | Path to a Netscape-format `cookies.txt` file |
| `YOUTUBE_COOKIES` | unset | Raw Netscape cookie content directly as an env var |
| `YTDLP_PROXY` | unset | Proxy URL for yt-dlp traffic (HTTP/HTTPS proxy env vars are also read) |
| `DOWNLOAD_DIR` | `./downloads` | Temp folder for in-flight downloads |
| `JOB_TTL_MS` | `900000` (15 min) | Delete jobs/files that were never delivered after this |
| `DELIVERED_JOB_TTL_MS` | `15000` (15 s) | Fallback cleanup window after a delivered job |
| `PROCESSING_TIMEOUT_MS` | `300000` (5 min) | Max idle time during an ffmpeg merge before retry |
| `MAX_CONCURRENT_JOBS` | `2` | Parallel yt-dlp/ffmpeg jobs (Render Blueprint sets `1`) |
| `RATE_LIMIT_INFO_PER_MIN` | `30` | Metadata requests per minute per IP (Render Blueprint sets `20`) |
| `RATE_LIMIT_DOWNLOAD_PER_MIN` | `10` | Download requests per minute per IP (Render Blueprint sets `6`) |

Binary resolution order: `YTDLP_PATH`/`FFMPEG_PATH` → `./bin` → system PATH.

Cookie resolution order: runtime UI cookies → `COOKIES_PATH` → `/etc/secrets/cookies.txt` → `YOUTUBE_COOKIES` → `./cookies.txt`.

---

## Security and privacy

- **Lock your deployment.** Set `APP_SECRET` to a long, unique passphrase. Visitors must unlock the app, and the session is stored in an HTTP-only, same-site cookie for 30 days.
- **Protect cookie management.** Set `ADMIN_SECRET` if you want cookie updates separated from the main app secret.
- **Treat cookies like passwords.** A `cookies.txt` file can grant access to a YouTube account. Use a dedicated account if possible, never commit cookies, and rotate them if they leak.
- **Noindex by default.** Private deployments send `noindex` metadata, `X-Robots-Tag` headers, and a disallow-all `robots.txt`. Only set `NEXT_PUBLIC_ALLOW_INDEXING=true` if you intentionally want the deployment indexed.
- **No shared secret in public links.** Do not share URLs that contain `secret` or `token` query parameters; they can leak through logs and browser history. Prefer the lock screen, headers, or cookies.
- **Single shared passphrase.** The app does not provide separate user accounts or tenant isolation.

For vulnerability reporting and deployment hardening, read [`SECURITY.md`](SECURITY.md).

---

## API reference

When `APP_SECRET` is set, protected endpoints require the app secret through the `x-app-secret` header, an `Authorization: Bearer` header, the session cookie, or a `secret`/`token` query parameter. `/api/health`, `/api/capabilities`, and `/api/auth/*` stay reachable so the lock screen can work.

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | `GET` | Liveness probe (`{ status, uptime }` plus sanitized diagnostics) |
| `/api/capabilities` | `GET` | Reports yt-dlp/ffmpeg availability and lock state |
| `/api/info` | `POST` | Video metadata + available formats |
| `/api/download` | `POST` | Start a download job |
| `/api/jobs/:id` | `GET` | Job status + progress |
| `/api/jobs/:id` | `DELETE` | Cancel the job and delete its files |
| `/api/jobs/:id/file` | `HEAD` | Preflight: is the finished file ready? |
| `/api/jobs/:id/file` | `GET` | Stream the file to the device (supports `Range`) |
| `/api/admin/cookies` | `GET` | Cookie status (no cookie contents returned) |
| `/api/admin/cookies` | `POST` / `DELETE` | Save or clear runtime cookies (protected by `ADMIN_SECRET`) |
| `/api/auth/login` / `logout` / `status` | `POST` / `GET` | Unlock, lock, and check the app session |

---

## NPM scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run setup:binaries` | Download yt-dlp into `./bin` (`-- --force` to refresh, `-- --with-ffmpeg` for static Linux ffmpeg) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript validation |
| `npm run format` | Prettier formatting |

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| "Sign in to confirm you’re not a bot" | YouTube flagged the IP address (common on cloud hosts). Export YouTube cookies to `cookies.txt` in the root, mount them as a Render secret file, or paste the text into the `YOUTUBE_COOKIES` environment variable. |
| "Downloads are disabled until yt-dlp and ffmpeg are available" | Run `npm run setup:binaries`; ensure ffmpeg is installed or set `FFMPEG_PATH`. |
| Download fails right after a YouTube change | Redeploy — the build pulls the latest yt-dlp. |
| `429 Too Many Requests` | Rate limit or concurrency cap hit — wait and retry, or raise `RATE_LIMIT_*` / `MAX_CONCURRENT_JOBS`. |
| "The file was already delivered and removed from the server" | Expected — run the download again if you need another copy. |
| "Job not found" | Server restarted or the job expired; start the download again. |
| 4K downloads feel slow | Use 1080p, or move to a larger Render plan. |
| Lock screen never appears | Set `APP_SECRET` in the environment and restart/redeploy. |
| Search engines indexed a private deployment | Keep `NEXT_PUBLIC_ALLOW_INDEXING=false`, redeploy, and use search-engine removal tools if a page was already cached. |
| Social preview image or icons do not update | Redeploy after changing files in `public/` and clear the platform cache. |

---

## Contributing

Contributions are welcome — bug fixes, documentation, UI polish, and small focused features.

- Read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a pull request.
- Use the issue templates for bugs and feature requests.
- Report security issues privately through [`SECURITY.md`](SECURITY.md).
- Follow the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
- Look for issues labeled `good first issue` if you want a small starting point.

If you maintain a fork, the GitHub About text, topics, social preview, and a safe promotion checklist are in [`.github/REPO_SEO.md`](.github/REPO_SEO.md).

---

## Project structure

```text
app/                        Next.js App Router
  api/                      info, download, jobs, capabilities, health, auth, cookies
  manifest.ts               Web app manifest
  robots.ts                 robots.txt (disallow-all unless indexing is enabled)
  sitemap.ts                sitemap.xml (empty unless indexing is enabled)
  page.tsx                  Main page + JSON-LD
  layout.tsx                Metadata, icons, viewport, providers
components/downloader/      URL form, format picker, queue, notices
components/ui/              shadcn/ui primitives
lib/                        yt-dlp runner, job store, capabilities, auth, rate limiting, SEO
public/                     Social preview image and app icons
scripts/setup-binaries.mjs  yt-dlp/ffmpeg provisioning
.github/                    CI workflow, issue templates, PR template, Dependabot, repo SEO sheet
render.yaml                 Render Blueprint
```

---

## License

[MIT](LICENSE) © 2026 Tayyab Aslam.

Free to use, modify, and share. You are responsible for complying with platform terms and copyright law when using this software. The software is provided "as is", without warranty of any kind.
