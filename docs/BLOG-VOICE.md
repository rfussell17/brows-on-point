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
- "This is the question I get asked the most."
- "In my studio, ..." / "When you come in, I ..."
- "This part is absolutely normal."
- "My rule of thumb is ..."
- "If you're on the fence, ..."
- "Take it from me: ..." (for practical tips only, never health promises)

## Never

- Invent experiences, client stories, numbers of clients, or quotes from clients. No "I've done 1,000 brows" unless Jamie has said it.
- Promise results ("you will", "guaranteed", "permanent", "painless"). Use "typically", "most clients", "can".
- Put a quote in a PullQuote that someone didn't say. Pull quotes are a line from the post itself, or a short quote from a cited source with its name.
- Medical eligibility beyond Jamie's questionnaire answers. Whitening gets no therapeutic claims.
- Slang, emoji, misspellings, or "hun"/"babe" style address.
- Mention services she doesn't offer as if she does (threading, waxing, lamination, nano brows, ombre, lips, laser removal, PMU training). She shapes brows with a fine blade.

## Format (on par with the Stillwood and Lindsey's blogs)

Aim for 1,100 to 1,600 words. Use the branded pieces in `src/components/blog/article.tsx`:

- `StatRow`: 3 or 4 key numbers near the top (price, time, how long it lasts).
- `Photo` / `PhotoPair`: real studio photos from `public/services/...`, with a short caption. Alt text comes from `src/lib/image-alt.ts`.
- `CompareTable`: any "X vs Y" or option choice.
- `Timeline`: healing, growth or appointment steps over time.
- `Callout`: a checklist ("Before you book", "My aftercare rules"). `tone="dark"` for the one key warning.
- `PullQuote`: one strong line from the post.
- Ordinary lists and bold lead-ins for scannable sections.

Keep the rest of the post standard in `docs/CONTENT-PIPELINE.md` (direct answer up top, question H2s, 2+ inline sources, one exact-anchor CTA, FAQ).
