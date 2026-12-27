# Anandia Hapsari, data analyst

My portfolio site, in English and Indonesian. Each project is written up as a case study: the question, what I found, and what I would change.

**First case study:** [How many kinds of customer are there?](src/content/projects/en/customer-clustering.md) Grouping 5,422 mutual fund investors to decide who should hear about government bonds. The original notebooks are in [Customer-Clustering-Assignment](https://github.com/arhapsari/Customer-Clustering-Assignment).

## Built with

- [Astro](https://astro.build), which builds the site as static pages
- [Sveltia CMS](https://github.com/sveltia/sveltia-cms), for editing content at `/admin/`
- Plain CSS, with no UI framework

## Run it locally

You need Node.js 24.

```sh
npm install
npm run dev
```

Then open http://localhost:4321. In local development, the admin is at `/admin/index.html`.

`npm run build` writes the finished site to `dist/`.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/projects/` | Case studies, one Markdown file per project and language |
| `src/content/pages/` | Text for the home, about and contact pages |
| `src/content/settings.json` | Profile links |
| `src/i18n.ts` | Menu, button and chart text in both languages |
| `src/components/` | Charts, the tile picture and project cards |
| `src/styles/global.css` | Colors, type and shared styles |
| `public/admin/config.yml` | Fields shown in the admin |

## Edit the content

Sign in at `/admin/` with a GitHub access token that can write to this repository. Each save is a commit to `main`.

To add a project by hand, put a file with the same name in `src/content/projects/en/` and `src/content/projects/id/`. Set `draft: true` to keep it off the site; the file is still visible in this repository.

A line with only `[chart: groups]` or `[chart: silhouette]` in a case study shows that chart. Both charts use the customer clustering data.

If you change a content field, update both `src/content.config.ts` and `public/admin/config.yml`.
