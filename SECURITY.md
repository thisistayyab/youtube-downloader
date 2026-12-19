# Security Policy

## Supported versions

Security fixes apply to the latest commit on the default branch. Please update to the latest version before reporting an issue.

## Reporting a vulnerability

**Do not open a public issue for security bugs.**

Use GitHub's private vulnerability reporting:

- https://github.com/thisistayyab/youtube-downloader/security/advisories/new

If that form is unavailable, contact the maintainer privately through the GitHub profile:

- https://github.com/thisistayyab

Please include:

- A short description of the problem and its impact.
- Steps to reproduce or a minimal proof of concept.
- The affected route, file, or environment variable.
- Your deployment type (local, Render, other) and browser if relevant.

Never send real cookies, `APP_SECRET`, `ADMIN_SECRET`, `.env` files, or other live credentials. Use dummy values in reports.

You can expect an initial response when the report is reviewed. Please allow time for a fix before public disclosure.

## In scope

- Authentication or lock-screen bypass.
- Exposure of `APP_SECRET`, `ADMIN_SECRET`, cookies, or downloaded files.
- Command injection or argument injection through download options.
- Path traversal or arbitrary file read through job/file routes.
- Server-side request forgery (SSRF) that bypasses the intended YouTube URL checks.
- Remote code execution or privilege escalation in the app or setup scripts.
- Access-control flaws in the cookie management API.

## Out of scope

- YouTube blocking, bot checks, or cookie expiry.
- Rate-limit or concurrency behavior that is working as documented.
- Denial of service caused by intentionally oversized inputs on your own instance.
- Vulnerabilities in third-party hosts (Render, proxies, browsers) or upstream yt-dlp/ffmpeg.
- Reports that require access to a secret or server you do not own.

## Deployment hardening checklist

- Set a long, unique `APP_SECRET` on every publicly reachable deployment.
- Set `ADMIN_SECRET` to protect cookie management actions.
- Keep `NEXT_PUBLIC_ALLOW_INDEXING` unset or `false` for private deployments.
- Never commit `.env.local`, `cookies.txt`, `*cookies*.txt`, or runtime session cookies. `.gitignore` covers these paths, but verify before every push.
- Use a dedicated or burner YouTube account for cookies when possible, and rotate cookies if they leak.
- Do not share URLs that contain `secret` or `token` query parameters. They can leak through logs, screenshots, and browser history.
- Run one instance per deployment. The job store and rate limiter are in-memory.
- Keep dependencies, yt-dlp, and ffmpeg up to date. Review Dependabot pull requests.
- Keep the deployment behind HTTPS (Render provides TLS automatically).
- Do not expose `DOWNLOAD_DIR` or the `./bin` folder through a web server.
- Enable GitHub private vulnerability reporting, secret scanning, push protection, Dependabot alerts, and security updates for the repository.

## Security design notes

- The app lock uses a single shared passphrase, not per-user accounts.
- For API clients, the app accepts the secret through headers, the HTTP-only session cookie, or query parameters. Prefer headers or the lock screen.
- The cookie status endpoint reports cookie source, size, and line count, but not cookie contents.
- Runtime cookies uploaded through the UI are stored under `DOWNLOAD_DIR` as `session-cookies.txt`. On Render, `DOWNLOAD_DIR` is under `/tmp`, which is ephemeral.
- Downloaded files are streamed and then deleted. They are not encrypted at rest while on the server, so rely on host access controls.
