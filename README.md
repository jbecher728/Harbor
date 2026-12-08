# Harbor

One page that links to every web app I've built. Each app gets a square with its icon, name and a short description, two squares across; scroll down to see more.

## Host it on GitHub Pages

1. Create a new public repo named `Harbor` and upload everything in this folder (keep the `icons` folder).
2. In the repo, open **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://jbecher728.github.io/Harbor/`.

## Add or change an app

All apps live in `apps.js`. Put the icon in `icons/` and add an entry:

- **Web app only:** give it a `web` link. Its square opens the web app directly.
- **Has a download:** also give it an `android` link (use a `releases/latest/download/...` link so it always gets the newest build). Its square opens `app.html?id=<id>`, which offers the web app and the download.
- **Neither yet:** leave both out and it shows as a "Coming soon" square, always at the end of the page.

Vanish has its own page in `vanish/`, and the Tip Jar is `tip.html` (edit its list to add payment methods).
