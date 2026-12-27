# Facts and claims

The permanent facts sheet is the [Facts Master](https://docs.google.com/spreadsheets/d/1pcJwrOjzUuEEjF0Db5oKnm7X9Z1wOdO-s6B9HcU3_Vs/edit) in Google Sheets. Everything published for Brows on Point follows it, always: the website, the blog, llms.txt, the Google profile and other listings.

- `facts.json` is the machine copy of the approved facts.
- `claim-rules.json` is the machine copy of the "Never say" tab.
- `scripts/check-claims.mjs` compares visible copy with both files.

## Rules

1. Publish a fact only if the sheet's "OK to publish?" column says Yes. `VERIFY` and `No` stay out of live copy.
2. If a fact isn't in the sheet, leave it out and add a question for Jamie. Never fill the gap with a guess.
3. Prices are the regular prices. Specials stay on the booking page.
4. Health, safety and outcome claims need a named source, and the copy must say what the source says.
5. When two sources disagree, publish neither until the Conflicts log has a winner.

## Changing a fact

1. Change the Facts Master first, with the source and date.
2. Change `facts.json` (or `claim-rules.json`) to match, in the same pull request as the copy.
3. Run `npm run test:claims` and `npm run check:claims`.

Never change `facts.json` or loosen a rule just to make the check pass.

## Where the check runs

- **Every pull request**, over the site and every queued post.
- **Before every build**, including Netlify's. A bad claim fails the build, so the live site stays as it was.
- **The daily blog job.** A post with a problem is held back, the others still publish, and the run fails so GitHub reports it.

## Exceptions

Put `claims-ok: <rule-id> <who and why>` in a comment on the same line or up to two lines above. This needs Robin's OK.

## What it can't catch

It finds known risky wording, wrong prices, wrong durations, unapproved percentages and wrong business details. It can't judge a brand new kind of claim, or text inside an image. Read new copy against the sheet before publishing.
