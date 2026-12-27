# Content pipeline

How blog posts get from idea to live. The blog teaches and the site converts: research questions go to posts, ready-to-buy searches go to service pages. Each keyword has one owner page (Keyword Owner Map, Drive: 00 Company Brain / 04 Research).

## Weekly (scheduled task, Mondays)

1. Pick the next 2 or 3 rows with Status "Queued" from the **Content audit and proposals** sheet (Drive: 06 SEO data).
2. Draft each post in `scheduled/blog/<slug>/` as `page.tsx` and `meta.json` (see below), on a branch off `seo`.
3. Open one PR into `seo` and save a Google Doc copy of each post to Drive 08 Drafts for review.
4. Update the sheet: set Status to "In review" and fill in the PR and Doc links. Add a Run log row.
5. Jamie signs off on health, safety and aftercare claims. Robin approves the rest. Then merge into `seo`.

Posts publish only after `seo` is merged to `main`, which needs Robin's confirmation. After that, the daily **Publish scheduled blog posts** GitHub Action copies any post whose `meta.date` has arrived into `src/app/blog/<slug>/`, registers it in `src/lib/blog-posts.ts`, checks the build, and pushes to `main`. The scheduled folder is kept and marked `PUBLISHED`.

## Monthly (1st of the month)

Compare `facts/facts.json` with the Facts Master and fix any difference. Refresh the Audit tab, AI prompt log (Ahrefs Brand Radar report `01a2914a-c07e-7436-b677-d1a9a4a200aa`), rankings, and the listing-consistency check, then send Robin the monthly report. In January, bump the year in year-titled posts.

## Post standard

- Voice and format: follow `docs/BLOG-VOICE.md`. Posts are first person as Jamie, text first, as long as the topic needs, with one or two visuals (photos, plus a table or timeline only where it really helps).
- `meta.json`: `title`, `description` (150 to 158 characters), `date` (the publish date, YYYY-MM-DD), `category`, `keywords`, `ogImage`.
- Open with a 40 to 60 word direct answer (the `tldr.summary` prop).
- H2s phrased as the questions people search.
- Cite at least 2 reputable sources (Health Canada, peer-reviewed or professional bodies), linked inline.
- The author box and visible dates come from `BlogPostLayout`.
- One CTA, to the owner service page, using the exact-match anchor (for example "microblading in West Kelowna" pointing to `/microblading`).
- No FAQ by default. Add one (`faqs` prop) only when there are real client questions the post doesn't already answer. Never restate an H2, the TL;DR, a table or a list. If only one question is left over, answer it in the body instead. FAQ schema is emitted only when a FAQ is visible on the page.
- Say each thing once in the body. The TL;DR is the only part that repeats the post.
- No `Kelowna` or `near me` in titles or H1s. One local sentence plus the CTA only, so posts don't compete with service pages.
- Facts only from the Facts Master, following `facts/README.md`. Run `npm run check:claims` before opening the PR; a post that fails is held back by the daily job. Anything unverified gets an `{/* VERIFY: ... */}` comment and an Open Questions row, and stays out of the copy.
- No promised outcomes, no client stories without consent, no therapeutic claims for whitening, and no medical eligibility statements beyond Jamie's questionnaire answers.

## Retiring a page

No page is retired until its content is filed in the Drive knowledge base. Retiring means merging into another page and adding a 301 in `next.config.mjs`. A retired slug is never recreated. Temporary redirects for planned posts get re-pointed when the post ships.
