# Blog voice and post format

Every Brows on Point post is written as Jamie, in the first person, the way she'd explain things to a client in her chair. This rule was built from Jamie's own words: the first-person copy on the service pages and her emails to Robin (Aug to Dec 2026). Spelling and grammar are always clean. Only the tone is hers.

## How Jamie sounds

- **Direct first.** She answers the question in the first line, then explains. Her emails are short and decisive ("Same price as basic", "Keep the combo. It's not a special. Just easier to book together"). Posts open the same way.
- **First person, warm, confident.** "I", "my", "in my studio", "my signature BOMB Lash Lift and Tint". She talks to "you".
- **Practical over clinical.** She explains why something matters for the client's morning, budget or healing, then gives the rule. Science is backed by a cited source, in plain words.
- **Upbeat, with the odd exclamation.** "I've got what you're after!", "make those eyes pop!", "It'll make you say 'I woke up like this!'". Use one or two per post, never one per paragraph.
- **Reassuring about normal things.** "absolutely normal", "don't panic". She sets expectations honestly (fading after the first session, more than one removal session).
- **Honest about what she doesn't do.** "I don't offer laser removal", "I don't carry that any longer". Say so plainly and point to a better option.
- **Conversational contractions.** I'm, I've, you'll, it's, don't.

## Phrases that fit

- "Here's the honest answer:"

- "In my studio, ..." / "When you come in, I ..."
- "Lash lifts are my specialty, ..." (lash posts only, once)
- "This part is absolutely normal."
- "My rule of thumb is ..."
- "If you're on the fence, ..."
- "Take it from me: ..." (for practical tips only, never health promises)

## Never

- Invent experiences, client stories, numbers of clients, or quotes from clients. No "I've done 1,000 brows", "most of my clients say..." or "the question I hear most" unless Jamie has said it. Say "typically" or cite a source instead.
- Promise results ("you will", "guaranteed", "permanent", "painless"). Use "typically", "most people" (with a source), "can".
- Put a quote in a PullQuote that someone didn't say. Pull quotes are a line from the post itself, or a short quote from a cited source with its name.
- Medical eligibility beyond Jamie's questionnaire answers. Whitening gets no therapeutic claims.
- Slang, emoji, misspellings, or "hun"/"babe" style address.
- Mention services she doesn't offer as if she does (threading, waxing, lamination, nano brows, ombre, lips, laser removal, PMU training). She shapes brows with a fine blade.

## Format (Robin, 2026-12-19)

Text first. Write as long as the topic needs and no longer: no filler to justify visuals. Most posts use one or two visuals; use more only when they really help (a real side-by-side comparison, a healing timeline that is the point of the post).

Pieces in `src/components/blog/article.tsx`:

- `Photo` / `PhotoPair`: real studio photos from `public/services/...` with a short caption. The default visual. Alt text comes from `src/lib/image-alt.ts`.
- `CompareTable`: only for a genuine comparison (X vs Y, or choosing between options).
- `Timeline`: only when the timeline is the subject (healing posts).
- `StatRow`, `Callout`, `PullQuote`: avoid. They repeat the TL;DR. Use plain lists, bold lead-ins and h3s instead.

Layout: one ~44rem column for everything (text, photos and tables the same width). Plain lists carry extra indent.

Keep the rest of the post standard in `docs/CONTENT-PIPELINE.md` (direct answer up top, question H2s, 2+ inline sources, one exact-anchor CTA, and a FAQ only if it adds something new).

## Consistency rules (2026-12-27)

- **Kelowna first.** The closing link says "[service] in Kelowna" (people search it about 14 times more than "West Kelowna"). The sentence before it says the studio is in West Kelowna, just across the bridge from Kelowna, and also sees clients from Peachland and Lake Country. Keep Kelowna out of post titles.
- **Ranges** use "to" in posts: "6 to 12 weeks", "Days 3 to 10".
- **Names:** Keratin, BOMB and Korean Lash Lift and Tint. All three typically last 6 to 12 weeks, so never say one lasts longest. BOMB is "my signature", not "exclusive".
- **Touch-ups** are always booked and priced separately. Never say one is included. The first one is 6 to 8 weeks after the first session, and it's up to the client to book it.
- **Lash lifts are Jamie's specialty.** Lash posts say so once.
- **Safety:** no "low risk", "safe" or "no damage" in our own voice. Quote the source, including the part that isn't flattering.
- **Links:** use `PostLink` (`src/components/blog/post-link.tsx`) for a post that may not be published yet. It shows plain text until that post is live. `relatedPosts` hides unpublished posts by itself. When you add a post, also add its slug to `src/lib/service-guides.ts` so the service page links to it.
- **Editing a live post:** set `updated` in `src/lib/blog-posts.ts`.
