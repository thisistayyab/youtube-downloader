# Repository SEO setup

Use this sheet to set up the GitHub repository page for discovery, trust, stars, and forks.

The goal is **honest discoverability**: clear description, accurate topics, useful README, and safe promotion. No black-hat SEO, no fake engagement, and no actions that put the GitHub account at risk.

---

## 1. About section (copy and paste)

Open the repository on GitHub → **About** (gear icon) → paste the description.

**Recommended description (186 characters):**

```text
Self-hosted YouTube downloader built with Next.js, yt-dlp, and ffmpeg. Password-lock your instance, stream files to your device, and delete them after delivery. Private deployment ready.
```

**Shorter alternative (145 characters):**

```text
Self-hosted YouTube downloader with yt-dlp, ffmpeg, and Next.js. Lock it with a password, stream files to your device, and keep the server clean.
```

**Website field:**

- Leave it **empty** while the deployment is private.
- Add the Render URL only if you intentionally want a public website link on the repo.

---

## 2. Topics (tags)

GitHub allows up to 20 topics. Use these 20, all lowercase with hyphens:

```text
youtube-downloader
self-hosted
yt-dlp
ffmpeg
nextjs
react
typescript
tailwindcss
shadcn-ui
nodejs
web-app
video-downloader
playlist-downloader
download-manager
privacy-first
password-protected
app-router
render
open-source
self-hosted-app
```

Copy as one comma-separated line:

```text
youtube-downloader, self-hosted, yt-dlp, ffmpeg, nextjs, react, typescript, tailwindcss, shadcn-ui, nodejs, web-app, video-downloader, playlist-downloader, download-manager, privacy-first, password-protected, app-router, render, open-source, self-hosted-app
```

**Optional GitHub CLI command** (run after `gh auth login` and after the repo is public):

```bash
gh repo edit thisistayyab/youtube-downloader \
  --description "Self-hosted YouTube downloader built with Next.js, yt-dlp, and ffmpeg. Password-lock your instance, stream files to your device, and delete them after delivery. Private deployment ready." \
  --add-topic youtube-downloader,self-hosted,yt-dlp,ffmpeg,nextjs,react,typescript,tailwindcss,shadcn-ui,nodejs,web-app,video-downloader,playlist-downloader,download-manager,privacy-first,password-protected,app-router,render,open-source,self-hosted-app
```

Do not add unrelated trending topics. Misleading topics can get the repo reported or hidden.

---

## 3. Social preview image

GitHub uses a 1280×640 image for link previews.

1. Open repository **Settings → General → Social preview**.
2. Upload [`public/og-image.jpg`](../public/og-image.jpg) (1280×640, about 92 KB, under GitHub's 1 MB limit).
3. Save, then paste the repo link into a private chat or draft to check the card.

The same image is used by the app's Open Graph and Twitter metadata.

---

## 4. GitHub settings checklist

Enable these to build trust and protect the repo:

- [ ] Make the repo **public** only after reviewing history for secrets: `git log --all --name-only` and a secret scanner such as `gitleaks detect --source .`.
- [ ] Confirm no `.env`, `cookies.txt`, `*cookies*.txt`, downloaded media, or private deployment URLs exist in the current tree or history.
- [ ] Enable **Issues**.
- [ ] Enable **Discussions** only if you plan to answer questions there. If enabled, add a Discussions link to the issue template config.
- [ ] Enable **Private vulnerability reporting** (Settings → Security).
- [ ] Enable **Secret scanning** and **Push protection** (free on public repos).
- [ ] Enable **Dependabot alerts** and **Dependabot security updates**.
- [ ] Add labels: `bug`, `enhancement`, `documentation`, `good first issue`, `help wanted`, `question`.
- [ ] Turn off unused features (Wiki, Projects) so the repo stays focused.
- [ ] Pin the repo on your GitHub profile after the README and social preview are ready.
- [ ] Create a first release/tag such as `v0.1.0` after the project builds cleanly.

Community files are already included:

- [`README.md`](../README.md)
- [`LICENSE`](../LICENSE)
- [`SECURITY.md`](../SECURITY.md)
- [`CONTRIBUTING.md`](../CONTRIBUTING.md)
- [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md)
- Issue forms in `.github/ISSUE_TEMPLATE/`
- Pull request template in `.github/pull_request_template.md`
- CI workflow in `.github/workflows/ci.yml`
- Dependabot config in `.github/dependabot.yml`

---

## 5. Keyword plan

Use these phrases naturally in the README, release notes, and posts. Do not stuff them.

**Primary:**

- self-hosted YouTube downloader
- yt-dlp web UI
- Next.js YouTube downloader
- private YouTube downloader
- password-protected downloader
- YouTube playlist downloader

**Secondary:**

- yt-dlp ffmpeg web app
- Render Blueprint Node.js
- self-hosted video downloader
- Next.js 16 App Router project
- download queue with progress
- temporary file cleanup after download

**Long-tail examples:**

- how to self-host a YouTube downloader on Render
- yt-dlp web interface with password protection
- Next.js yt-dlp ffmpeg downloader setup
- self-hosted downloader that deletes files after delivery
- private YouTube downloader with cookie management

The repo name, About description, first README paragraph, and topics already target the primary terms.

---

## 6. How GitHub search ranks repos

No one can guarantee ranking. GitHub search and external search engines use signals such as:

- Repo name and About description.
- Topics.
- README quality and relevant text near the top.
- Stars, forks, and watchers.
- Recent commits, releases, and issue activity.
- License and community files.
- Links from relevant pages that mention the repo.

Practical actions:

- Keep the README accurate and update it with real features.
- Cut small, clear releases with useful notes.
- Respond to issues and pull requests.
- Keep commit history active but honest.
- Ask for feedback, not stars.

---

## 7. Safe promotion plan (account-safe)

Share the repo in places where it is relevant and allowed:

1. Your own GitHub profile: pin the repo and add a short bio line.
2. A short post on a platform you use, with one clear use case and the preview image.
3. Relevant open-source or self-hosting communities that allow project showcases. Read their rules first.
4. A release post for `v0.1.0` with screenshots and setup steps.
5. A “Show” style post only once per major release, not daily.

Write honest copy. Example:

> I built a self-hosted YouTube downloader with Next.js 16, yt-dlp, and ffmpeg. It has a password lock, a live download queue, and deletes files after delivery. Feedback and contributions are welcome.

### Never do these

These can get the GitHub account or repository flagged and removed:

- Buying, trading, or farming stars, forks, watchers, or follows.
- Follow-for-follow, star-for-star, or engagement pods.
- Bots, scripts, or mass messages asking for stars.
- Misleading titles, fake screenshots, or claims that are not true.
- Keyword stuffing or unrelated trending topics.
- Posting the same promo message across many communities.
- Uploading copyrighted media, cookies, or private deployment credentials.
- Impersonating YouTube, Google, or another project.
- Building a commercial piracy service around the repo.

Stars and forks cannot be guaranteed by SEO alone. They come from a useful tool, clear docs, trust, and sharing it with the right people.

---

## 8. Launch sequence

1. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build`.
2. Check git history for secrets.
3. Make the repo public.
4. Fill About, topics, and social preview.
5. Turn on security and Dependabot settings.
6. Create release `v0.1.0`.
7. Pin the repo on your profile.
8. Share once in a relevant community and ask for feedback.
