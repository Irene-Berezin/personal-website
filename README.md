# ireneberezin.com

Personal academic site built with [Jekyll](https://jekyllrb.com) and
[AcademicPages](https://github.com/academicpages/academicpages.github.io), a fork of
[Minimal Mistakes](https://mademistakes.com/work/minimal-mistakes-jekyll-theme/).

## Where things live

| What | File |
|---|---|
| Home page text | `_pages/about.md` |
| CV page | `_pages/cv.md` |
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

- **Cloudflare Pages**: build command `bundle exec jekyll build`, output directory `_site`.
- **GitHub Pages**: Settings → Pages → Source: GitHub Actions → "Jekyll".

`assets/js/main.min.js` is committed. If you edit `assets/js/_main.js` or `theme.js`, rebuild it with `npm install && npm run build:js`.
