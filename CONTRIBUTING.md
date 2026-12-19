# Contributing

Thanks for your interest in improving YouTube Downloader. Bug reports, documentation fixes, UI polish, and focused features are all welcome.

## Before you start

- Read the [README](README.md) and [Security Policy](SECURITY.md).
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- For security issues, report privately through [SECURITY.md](SECURITY.md), not a public issue.
- For bugs and features, use the GitHub issue templates.

## Ways to help

- Star the repository if you find it useful.
- Fork it and share improvements through a pull request.
- Report reproducible bugs with clear steps.
- Improve setup docs, troubleshooting notes, and deployment examples.
- Pick an issue labeled `good first issue`.
- Share the project honestly in communities where self-promotion is allowed. Do not use bots, fake engagement, or star exchanges.

## Local development

**Prerequisites:** Node.js 20+, ffmpeg on PATH, and Git.

```bash
git clone https://github.com/thisistayyab/youtube-downloader.git
cd youtube-downloader
npm install
npm run setup:binaries
cp .env.example .env.local
npm run dev
```

Useful checks before opening a pull request:

```bash
npm run typecheck
npm run lint
npm run build
```

For formatting:

```bash
npm run format
```

## Pull request process

1. Fork the repository and create a branch from the default branch (`master`).
   ```bash
   git checkout -b feat/short-description
   ```
2. Keep the change focused. Avoid unrelated refactors in the same pull request.
3. Follow the existing code style: TypeScript, Next.js App Router, Tailwind CSS, and shadcn/ui patterns.
4. Update `README.md` or `.env.example` when you change behavior, environment variables, or setup steps.
5. Add no new dependencies unless they are needed for the change.
6. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
7. Fill in the pull request template, including what you tested and any UI screenshots.
8. Confirm that no secrets, cookies, binaries, downloads, or `.env` files are included.

## Commit messages

Clear, conventional-style messages are preferred:

- `feat: add playlist format summary`
- `fix: handle expired session cookie on lock screen`
- `docs: clarify Render cookie setup`
- `refactor: simplify job cleanup timer`
- `chore: update dependencies`

## Do not

- Commit `cookies.txt`, `*cookies*.txt`, `.env.local`, session cookies, API keys, or private deployment URLs.
- Commit downloaded media, `./bin`, `./downloads`, or build output.
- Add features that bypass authentication, hide activity, or abuse third-party services.
- Open low-quality or repeated pull requests to inflate activity.
- Use the project to download content you do not own or have permission to save.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
