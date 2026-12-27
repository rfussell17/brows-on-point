#!/usr/bin/env node
/**
 * Stops wrong or risky claims from being published.
 *
 * Reads the visible copy in the site and the queued blog posts and compares it
 * with facts/facts.json (approved facts) and facts/claim-rules.json (wording
 * that must never be published). Runs before every build, so a bad claim fails
 * the deploy and the live site stays as it was.
 *
 * Run: npm run check:claims             site and queued posts
 *      node scripts/check-claims.mjs --site    site only (used before a build)
 *
 * Exception: put `claims-ok: <rule-id> <reason>` in a comment on the same line
 * or up to two lines above. Only with Robin's OK. See facts/README.md.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'))
const FACTS = readJson('facts/facts.json')
const RULES = readJson('facts/claim-rules.json').rules.map((r) => ({
  ...r,
  re: new RegExp(r.pattern, 'gi'),
  unlessRe: r.unless && new RegExp(r.unless, 'i'),
}))
const SERVICES = Object.entries(FACTS.services).map(([slug, s]) => ({
  slug,
  ...s,
  re: new RegExp(s.match, 'i'),
}))
const bySlug = new Map(SERVICES.map((s) => [s.slug, s]))

/** Client reviews are quoted word for word, so they aren't Jamie's claims. */
const SKIP_FILES = ['src/lib/testimonials.ts']
const INLINE = new Set(['strong', 'em', 'b', 'i', 'a', 'Link', 'span', 'br'])
const SKIP_ATTRS = new Set([
  'className',
  'href',
  'src',
  'id',
  'key',
  'rel',
  'target',
  'sizes',
  'type',
])
/** Paths, links, class names and CSS values, which are never visible copy. */
const NOT_COPY =
  /^(\/|https?:|#|@|\.)|(^|\s)(bg|text|px|py|mt|flex|grid|ring|rounded|data|hover|after)[-:[]|(calc|polygon|gradient)\(|^[\d.,\s]+%$/
const ENTITIES = {
  amp: '&',
  apos: "'",
  quot: '"',
  nbsp: ' ',
  ldquo: '“',
  rdquo: '”',
  lsquo: '‘',
  rsquo: '’',
  ndash: '–',
  mdash: '—',
  hellip: '…',
}
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m)
const clean = (s) => decode(s).replace(/\s+/g, ' ').trim()

const isStringNode = (n) =>
  ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)
const stringOf = (n) => {
  if (isStringNode(n)) return n.text
  if (ts.isTemplateExpression(n))
    return (
      n.head.text + n.templateSpans.map((s) => `{} ${s.literal.text}`).join('')
    )
  return null
}
const propName = (n) =>
  ts.isPropertyAssignment(n) &&
  (ts.isIdentifier(n.name) || ts.isStringLiteral(n.name))
    ? n.name.text
    : null
const objectString = (obj, name) => {
  const p = obj.properties.find((x) => propName(x) === name)
  return p ? stringOf(p.initializer) : null
}

/** Pulls every piece of visible copy out of a .ts or .tsx file. */
export function extractUnits(source, file) {
  const sf = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  const units = []
  const lineOf = (n) => sf.getLineAndCharacterOfPosition(n.getStart()).line + 1
  const add = (text, node, extra = {}) => {
    const t = clean(text)
    if (/[a-z$]/i.test(t)) units.push({ text: t, line: lineOf(node), ...extra })
  }
  const tagOf = (n) =>
    ts.isJsxElement(n) ? n.openingElement.tagName.getText() : null

  function flatten(node, ctx) {
    let out = ''
    for (const child of node.children) {
      if (ts.isJsxText(child)) out += child.text
      else if (ts.isJsxExpression(child)) {
        const s = child.expression && stringOf(child.expression)
        if (s !== null && s !== undefined) out += s
        else {
          out += ' '
          if (child.expression) visit(child.expression, ctx)
        }
      } else if (ts.isJsxElement(child) && INLINE.has(tagOf(child))) {
        visitAttrs(child.openingElement, ctx)
        out += flatten(child, ctx)
      } else {
        out += ' '
        visit(child, ctx)
      }
    }
    return out
  }
  function visitAttrs(el, ctx) {
    for (const attr of el.attributes.properties) {
      if (!ts.isJsxAttribute(attr) || !attr.initializer) continue
      if (!SKIP_ATTRS.has(attr.name.getText())) visit(attr.initializer, ctx)
    }
    addTable(el, ctx)
  }
  /** Joins each table cell with its row and column headings, so '$80' is checked against its own service. */
  function addTable(el, ctx) {
    const attr = (name) => {
      const a = el.attributes.properties.find(
        (p) => ts.isJsxAttribute(p) && p.name.getText() === name,
      )
      const e =
        a?.initializer &&
        ts.isJsxExpression(a.initializer) &&
        a.initializer.expression
      return e && ts.isArrayLiteralExpression(e) ? e.elements : null
    }
    const columns = attr('columns')
    const rows = attr('rows')
    if (!columns || !rows) return
    for (const row of rows) {
      if (!ts.isArrayLiteralExpression(row)) continue
      const first = stringOf(row.elements[0]) ?? ''
      row.elements.forEach((cell, i) => {
        const s = stringOf(cell)
        if (i && s)
          add(
            `${first} ${(columns[i] && stringOf(columns[i])) ?? ''}: ${s}`,
            cell,
            ctx,
          )
      })
    }
  }
  function visit(node, ctx) {
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node)) return
    if (ts.isJsxElement(node) || ts.isJsxFragment(node)) {
      if (tagOf(node) === 'blockquote') return
      if (ts.isJsxElement(node)) visitAttrs(node.openingElement, ctx)
      add(flatten(node, ctx), node, ctx)
      return
    }
    if (ts.isJsxSelfClosingElement(node)) return visitAttrs(node, ctx)
    if (ts.isObjectLiteralExpression(node)) {
      const slug = objectString(node, 'slug')
      const service = node.properties.find((p) => propName(p) === 'service')
      const name = objectString(node, 'name')
      const price = objectString(node, 'price')
      if (slug && bySlug.has(slug)) ctx = { ...ctx, service: slug }
      else if (service && name)
        ctx = { ...ctx, service: SERVICES.find((s) => s.re.test(name))?.slug }
      if (name && price) add(`${name}: ${price}`, node, ctx)
    }
    if (ts.isPropertyAssignment(node) && propName(node) === 'results') {
      const s = stringOf(node.initializer)
      if (s) return add(`Results last ${s}`, node, ctx)
    }
    const s = stringOf(node)
    if (s !== null) {
      // A bare '$80' in a table is checked with its headings in addTable.
      if (/^\$\d+$/.test(s) && ts.isArrayLiteralExpression(node.parent)) return
      if (!NOT_COPY.test(s) && /[\s$\d]/.test(s)) add(s, node, ctx)
      return
    }
    ts.forEachChild(node, (c) => visit(c, ctx))
  }
  visit(sf, {})
  return units
}

const norm = (s) => s.replace(/\s*(–|-|to)\s*/g, '-').toLowerCase()

/** Checks one piece of copy. `context` lists the service slugs its page is about. */
export function checkText(text, context = []) {
  const found = []
  const fail = (id, match, why, say) => found.push({ id, match, why, say })
  const mentioned = SERVICES.filter((s) => s.re.test(text)).map((s) => s.slug)
  const relevant = new Set([...context, ...mentioned])

  for (const r of RULES) {
    if (r.services && !r.services.some((s) => relevant.has(s))) continue
    if (r.unlessServices?.some((s) => context.includes(s))) continue
    r.re.lastIndex = 0
    for (const m of text.matchAll(r.re)) {
      const sentence = text.slice(
        Math.max(text.lastIndexOf('. ', m.index) + 1, 0),
        (text.slice(m.index).search(/[.?!](\s|$)/) + 1 || text.length) +
          m.index,
      )
      if (r.questionsOk && sentence.trim().endsWith('?')) continue
      if (r.unlessRe?.test(sentence)) continue
      fail(r.id, m[0], r.why, r.say)
    }
  }

  // Prices: each amount must belong to a service this copy is about.
  const amounts = [...text.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)/g)].map((m) => ({
    raw: m[0],
    index: m.index,
    value: Number(m[1].replace(/,/g, '')),
  }))
  if (amounts.length) {
    const pool = relevant.size ? [...relevant] : [...bySlug.keys()]
    const prices = pool.flatMap((s) => bySlug.get(s)?.prices ?? [])
    const ok = new Set(
      [...prices, ...FACTS.generalPrices].flatMap((p) => p.amounts),
    )
    for (const a of amounts)
      if (!ok.has(a.value))
        fail(
          'price',
          a.raw,
          `Not an approved price for ${pool.join(', ')}.`,
          'Use the price in the facts sheet.',
        )
    // "Keratin $75": the amount right after an option must be that option's own.
    for (const p of prices) {
      const re = new RegExp(
        `(?:${p.match})[^$.;,]{0,40}\\$\\s?(?<amount>\\d+)`,
        'gi',
      )
      for (const m of text.matchAll(re)) {
        const amount = Number(m.groups.amount)
        // Look back to the last punctuation too, so 'Upper and lower $320' reads as one option.
        const before = text.slice(0, m.index).match(/[^$.;,:]*$/)[0]
        const between = (before + m[0]).toLowerCase()
        const other = prices.some(
          (q) =>
            q !== p &&
            new RegExp(q.match, 'i').test(between) &&
            q.amounts.includes(amount),
        )
        if (/\b(from|start)/.test(between)) continue
        if (!other && !p.amounts.includes(amount) && amount !== 50)
          fail(
            'price',
            m[0],
            `${p.label} is $${p.amounts.join(', $')} (${p.fact}).`,
            'Use the price in the facts sheet.',
          )
      }
    }
  }

  // How long results last, when the copy is about one service.
  const about =
    mentioned.length === 1 ? mentioned : mentioned.length ? [] : context
  if (about.length === 1 && bySlug.get(about[0])) {
    const lasts = bySlug.get(about[0]).lasts
    const re =
      /\b(?:lasts?|lasting|holds?)\b[^.?!$]{0,40}?(\d+(?:\s*(?:-|–|to)\s*\d+)?)\s*(weeks?|months?|years?)/gi
    for (const m of text.matchAll(re)) {
      const [range, unit] = [norm(m[1]), m[2].toLowerCase().replace(/s?$/, 's')]
      if (!lasts.length) continue
      const ok = lasts.some((l) => {
        const [r, u] = l.split(' ')
        return u === unit && (r === range || r.split('-').at(-1) === range)
      })
      if (!ok)
        fail(
          'longevity',
          m[0],
          `The facts sheet says ${lasts.join(' or ')}.`,
          `Use ${lasts.join(' or ')}.`,
        )
    }
  }

  // Any percentage is a statistic, and statistics need a fact behind them.
  const okPercents = new Set(FACTS.allowedPercentages.flatMap((p) => p.values))
  for (const m of text.matchAll(/(\d+(?:\.\d+)?(?:\s*(?:-|–|to)\s*\d+)?)\s?%/g))
    if (!okPercents.has(norm(m[1])))
      fail(
        'statistic',
        m[0],
        'This percentage is not in the facts sheet.',
        'Remove it, or add the source to the facts sheet first.',
      )

  const id = FACTS.identity
  for (const m of text.matchAll(/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g))
    if (m[0].replace(/\D/g, '') !== id.phone.replace(/\D/g, ''))
      fail('phone', m[0], `The phone number is ${id.phone}.`, id.phone)
  for (const m of text.matchAll(/\bV\d[A-Z] ?\d[A-Z]\d\b/g))
    if (m[0].replace(' ', '') !== id.postalCode.replace(' ', ''))
      fail(
        'postal-code',
        m[0],
        `The postal code is ${id.postalCode}.`,
        id.postalCode,
      )
  for (const m of text.matchAll(/\b(\d+)(?:x| ?×)? certifi(?:ed|cations?)\b/gi))
    if (Number(m[1]) !== id.certifications)
      fail(
        'certifications',
        m[0],
        `Jamie has ${id.certifications} certifications.`,
        `${id.certifications} certifications`,
      )
  for (const m of text.matchAll(/\bsince (\d{4})\b/gi))
    if (m[1] !== id.since)
      fail(
        'since',
        m[0],
        `Jamie has been in business since ${id.since}.`,
        `since ${id.since}`,
      )
  return found
}

/** Which services a file is about, from its path. */
function contextFor(file) {
  const slug = path.basename(path.dirname(file))
  if (bySlug.has(slug)) return [slug]
  if (!file.includes('/blog/')) return []
  const words = slug.replace(/-/g, ' ')
  return SERVICES.filter((s) => s.re.test(words)).map((s) => s.slug)
}

export function checkSource(source, file) {
  const lines = source.split('\n')
  const units = file.endsWith('.json')
    ? Object.entries(JSON.parse(source)).flatMap(([k, v]) =>
        ['title', 'description', 'keywords'].includes(k)
          ? [v].flat().map((text) => ({
              text,
              line: lines.findIndex((l) => l.includes(`"${k}"`)) + 1,
            }))
          : [],
      )
    : extractUnits(source, file)
  const seen = new Set()
  return units.flatMap((u) =>
    checkText(u.text, u.service ? [u.service] : contextFor(file)).flatMap(
      (p) => {
        const near = lines.slice(Math.max(u.line - 3, 0), u.line).join('\n')
        if (new RegExp(`claims-ok: ${p.id} \\S+`).test(near)) return []
        const key = `${u.line}|${p.id}|${p.match}`
        if (seen.has(key)) return []
        seen.add(key)
        return [{ ...p, file, line: u.line, text: u.text }]
      },
    ),
  )
}

const walk = (dir) =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const p = `${dir}/${e.name}`
    return e.isDirectory() ? walk(p) : /\.tsx?$/.test(e.name) ? [p] : []
  })
const checkFile = (f) =>
  checkSource(fs.readFileSync(path.join(root, f), 'utf8'), f)

/** Business details in code must match the facts file exactly. */
function checkIdentity() {
  const site = fs.readFileSync(path.join(root, 'src/lib/site.ts'), 'utf8')
  const business = fs.readFileSync(
    path.join(root, 'src/lib/business.ts'),
    'utf8',
  )
  const id = FACTS.identity
  const checks = [
    ['src/lib/site.ts', site, `BUSINESS_PHONE = '${id.phone}'`],
    ['src/lib/site.ts', site, `BUSINESS_EMAIL = '${id.email}'`],
    ['src/lib/site.ts', site, `ACUITY_URL = '${id.bookingUrl}'`],
    ['src/lib/site.ts', site, `GOOGLE_RATING = ${id.googleRating}`],
    ['src/lib/site.ts', site, `GOOGLE_REVIEW_COUNT = ${id.googleReviewCount}`],
    [
      'src/lib/site.ts',
      site,
      `${id.street}, West Kelowna, BC ${id.postalCode}`,
    ],
    ['src/lib/business.ts', business, `owner: '${id.owner}'`],
    ['src/lib/business.ts', business, `foundingYear: '${id.since}'`],
  ]
  return checks
    .filter(([, src, want]) => !src.includes(want))
    .map(([file, , want]) => ({
      id: 'business-details',
      file,
      line: 1,
      match: want,
      why: 'A business detail differs from facts/facts.json.',
      say: want,
      text: want,
    }))
}

export const checkSite = () => [
  ...checkIdentity(),
  ...walk('src')
    .filter((f) => !SKIP_FILES.includes(f))
    .flatMap(checkFile),
]
export const checkPost = (slug) =>
  ['page.tsx', 'meta.json'].flatMap((f) =>
    checkFile(`scheduled/blog/${slug}/${f}`),
  )
export const checkQueue = () =>
  fs
    .readdirSync(path.join(root, 'scheduled/blog'), { withFileTypes: true })
    .filter(
      (e) =>
        e.isDirectory() &&
        !fs.existsSync(path.join(root, 'scheduled/blog', e.name, 'PUBLISHED')),
    )
    .flatMap((e) => checkPost(e.name))

export function report(problems) {
  for (const p of problems)
    console.error(
      `\n${p.file}:${p.line}  [${p.id}] "${p.match}"\n  Why: ${p.why}\n  Say: ${p.say}`,
    )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteOnly = process.argv.includes('--site')
  const problems = [...checkSite(), ...(siteOnly ? [] : checkQueue())]
  report(problems)
  console.log(
    problems.length
      ? `\n${problems.length} claim problem(s). Nothing was published. See facts/README.md.`
      : 'Claims check passed.',
  )
  process.exit(problems.length ? 1 : 0)
}
