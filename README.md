# Padel Game - download website

Static site (HTML, CSS, vanilla JS). No frameworks, no trackers, no external CDNs. Works on GitHub Pages and Cloudflare Pages. The APK is **not** in this repo; it is hosted on GitHub Releases.

## What to edit

| What | Where |
|---|---|
| Download URL, version, file name, size, release date, headsets, storage, phone number, release notes, releases list | Config block at the top of `script.js` (single source of truth) |
| Screenshots | `assets/images/shot-1.webp` to `shot-6.webp` (taken from the gameplay video) |
| Gameplay video | `assets/video/gameplay.mp4` (H.264, 720x720) and `assets/images/video-poster.webp`; page `video.html` (home page only has a teaser card in section `#video`) |
| Domain (`YOUR-DOMAIN`) | `index.html` (canonical, Open Graph, Twitter), `robots.txt`, `sitemap.xml` |
| Team section | `index.html`, section `#credits`; delete the Team card to remove it |
| Privacy "Last updated" date | `privacy.html` |

If `GITHUB_RELEASE_ASSET_URL` still contains `PASTE_`, the DOWNLOAD APK button is disabled and says "Download coming soon". The site never starts a download by itself and never invents a URL.

## Replace the screenshots

The six gallery images are placeholders (`assets/images/shot-1.svg` to `shot-6.svg`): main menu, settings, match setup, racket in hand, court with scoreboard, rally.

1. Export your real screenshots as WebP or JPEG at 1280x720 (for example `shot-1.webp`).
2. Put them in `assets/images/`.
3. In `index.html`, change each `shot-N.svg` to `shot-N.webp` (it appears in `data-full`, in the `<img src>`, and for shot-5 also in the hero).
4. Add `assets/images/og.jpg` (1200x630) for link previews.

## Step 1: Create the GitHub Release with the APK

1. Create a GitHub repository for your APK releases (it can be the same repo as this site).
2. Open the repo, then **Releases**, then **Draft a new release**.
3. Create a tag such as `v1.0.0` and a title such as `Padel Game v1.0.0`.
4. Attach `PadelGameApk.apk` by dragging it into the assets box. Keep the file name exactly `PadelGameApk.apk`.
5. Add the release notes and click **Publish release**.

## Step 2: Copy the asset URL

The direct URL has this shape:

```
https://github.com/<user>/<repo>/releases/download/<tag>/PadelGameApk.apk
```

Or right-click the APK in the release's Assets list and copy the link address. The "View all releases" button opens `releases.html` on this site, not GitHub.

## Step 3: Paste it into the config

In `script.js`:

```js
const GITHUB_RELEASE_ASSET_URL = "https://github.com/<user>/<repo>/releases/download/v1.0.0/PadelGameApk.apk";
const FILE_NAME = "PadelGameApk.apk";   // same as the file attached to the release
const FILE_SIZE = "xx.x MB";           // from the real file properties
const RELEASE_DATE = "2026-12-01";     // optional
```

To list a new version on `releases.html`, add a new entry at the top of the `RELEASES` array.

## Step 4a: Deploy on GitHub Pages

1. Push the contents of this folder to a GitHub repository (the `index.html` must be at the root).
2. Repo **Settings**, then **Pages**.
3. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://<user>.github.io/<repo>/`.
5. The included `.nojekyll` file stops GitHub from processing the files.

Note: on a project site (`/<repo>/`) the custom 404 page is only used when the site is served from a custom domain or a user site, because GitHub Pages looks for `404.html` at the site root. All links in this project are relative, so everything else works under any sub-path.

## Step 4b: Deploy on Cloudflare Pages

1. Cloudflare dashboard, **Workers & Pages**, **Create**, **Pages**, **Connect to Git**, pick your repo.
2. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (the repo root).
3. Click **Save and Deploy**. The site goes live at `https://<project>.pages.dev`.
4. Or choose **Upload assets** and upload this folder directly. Cloudflare serves `404.html` automatically.

## Step 5: Attach a custom domain

**GitHub Pages**
1. Repo **Settings**, **Pages**, **Custom domain**, enter `www.example.com`, Save.
2. At your DNS provider add a `CNAME` record: `www` pointing to `<user>.github.io`.
3. For an apex domain (`example.com`) add four `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (confirm these in GitHub's current docs).
4. Wait for DNS, then tick **Enforce HTTPS**.

**Cloudflare Pages**
1. Your project, **Custom domains**, **Set up a custom domain**.
2. If the domain's DNS is on Cloudflare the records are added for you. Otherwise add a `CNAME` pointing to `<project>.pages.dev`.
3. HTTPS certificates are issued automatically.

After the domain works, replace every `YOUR-DOMAIN` in `index.html`, `robots.txt` and `sitemap.xml`.

## Before you publish

- Check the licence of every asset in the game (for example any music track, Mixamo animations, BNG framework). Remove anything you cannot redistribute.
- Check `HEADSETS` and `MIN_STORAGE` in `script.js` match what you actually tested.
- Open the site at phone, tablet and desktop widths and click every button.

## Files

```
index.html  releases.html  privacy.html  404.html
style.css   script.js
robots.txt  sitemap.xml   .nojekyll
assets/images/   shot-1..6.webp, og.jpg, video-poster.webp
assets/video/    gameplay.mp4
assets/icons/    favicon.svg
```

Padel Game is an independently developed application. It is not affiliated with, endorsed by, or sponsored by Meta Platforms, Inc. Meta Quest is a trademark of Meta Platforms, Inc.

## Hero background (3D layers)

The first screen uses 4 layers: `assets/images/hero-bg.webp` (stadium, player removed), `hero-player.webp` (player cut-out with transparency), a CSS light glow and floating dust. Mouse movement shifts them at different speeds for a 3D depth effect. To change it, replace those two images (same 16:9 size, same framing). CSS is under "Hero: 3D layered background" in `style.css`, the parallax code is at the end of `script.js`.

## Coupon and download

- Clicking any DOWNLOAD APK button opens a pop-up that asks for a coupon code (hidden like a password). Only a valid code starts the download and shows the thank-you window. Nothing is remembered, so it asks every time.
- The coupon is case-sensitive and must be typed exactly as stored (lowercase).
- Coupons are stored as SHA-256 hashes in `COUPON_HASHES`, so the code itself is not written in the file. To add a coupon:

  ```
  python3 -c "import hashlib;print(hashlib.sha256(b'your-code').hexdigest())"
  ```

  and add the printed hash to `COUPON_HASHES`.
- "View all releases" opens a pop-up on the same page (back button just closes it). `releases.html` remains only as a fallback.
- The SHA-256 of the APK is kept in `SHA256` in `script.js` but is not displayed on the page.
- A static site cannot truly protect a download (anyone who reads the page source can find the link).
