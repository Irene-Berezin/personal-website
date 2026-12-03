# ireneberezin.com

Personal academic site built with [Jekyll](https://jekyllrb.com) and
[AcademicPages](https://github.com/academicpages/academicpages.github.io), a fork of
[Minimal Mistakes](https://mademistakes.com/work/minimal-mistakes-jekyll-theme/).

## Where things live

| What | File |
|---|---|
| Home page text | `_pages/about.md` |
| CV page | `_pages/cv.md` |
| Notes and Friends pages | `_pages/notes.md`, `_pages/friends.md` |
| Sidebar (name, bio, links, photo) | `author:` block in `_config.yml` |
| Header links | `_data/navigation.yml` |
| Colour theme | `site_theme` in `_config.yml` (`default` or `mint`; `air`, `sunrise`, `dirt` and `contrast` are in `_unused/template/_sass/theme/` and need moving back first) |
| Font | `_sass/_fonts.scss` (EB Garamond, loaded in `_includes/head/custom.html`) |
| Home page banner | `header: image:` in `_pages/about.md`; the picture is `images/garibaldi-banner.jpg` |
| Footer | text in `_includes/footer.html`; position in `_sass/layout/_footer-position.scss` |
| Dark mode | turned off: the toggle was removed from `_includes/masthead.html` and the `_dark` theme import from `assets/css/main.scss` |
| Profile photo | `images/me.jpg` |
| CV PDF | `irene_berezin_resume_aug_2026-1.pdf` |

## Run locally

```bash
bundle install
bundle exec jekyll serve -l -H localhost
```

Then open http://localhost:4000.

## Deploy

```bash
npm run deploy
```

This builds the site for production into `_deploy/`, stops if any page links to
`localhost`, commits any changes as "update", uploads the site to ireneberezin.com, and
pushes to GitHub. If the upload fails, nothing is pushed. The site is the Cloudflare Worker
`lingering-sky-5377` (static files only, no Pages project); the settings are in
`wrangler.jsonc` and the steps in `scripts/deploy.sh`. The first run may ask you to sign
in to Cloudflare in the browser.

Don't upload `_site/`: a running `jekyll serve` rewrites it with `http://localhost:4000`
links.

To undo an upload: `npx wrangler rollback --name lingering-sky-5377`, then pick the
previous version.

`assets/js/main.min.js` is committed. If you edit `assets/js/_main.js` or `theme.js`, rebuild it with `npm install && npm run build:js`.
