#!/usr/bin/env node
/**
 * Publishes scheduled blog posts whose date has arrived.
 *
 * A scheduled post lives in scheduled/blog/<slug>/ as:
 *   page.tsx   the post, written exactly as it will sit in src/app/blog/<slug>/
 *   meta.json  { title, description, date (YYYY-MM-DD), category, keywords?, ogImage? }
 *
 * When meta.date <= today (America/Vancouver), the post is copied into
 * src/app/blog/<slug>/page.tsx and its entry added to src/lib/blog-posts.ts.
 * The scheduled folder is kept and marked with PUBLISHED so nothing is ever
 * deleted and a post can't publish twice.
 *
 * Every due post is checked against facts/ first. A post with a wrong or risky
 * claim is held back, and the run is marked as failed so someone looks at it.
 *
 * Run: node scripts/publish-scheduled.mjs [--dry-run]
 */
import fs from 'node:fs'
import path from 'node:path'
import { checkPost, report } from './check-claims.mjs'

const root = process.cwd()
const scheduledDir = path.join(root, 'scheduled/blog')
const registry = path.join(root, 'src/lib/blog-posts.ts')
const dryRun = process.argv.includes('--dry-run')

const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Vancouver',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date())

function entryFor(slug, meta) {
  const lines = [`  '${slug}': {`]
  for (const key of ['title', 'description', 'date', 'category', 'ogImage']) {
    if (meta[key]) lines.push(`    ${key}: ${JSON.stringify(meta[key])},`)
  }
  if (meta.keywords?.length)
    lines.push(`    keywords: ${JSON.stringify(meta.keywords)},`)
  lines.push('  },')
  return lines.join('\n')
}

if (!fs.existsSync(scheduledDir)) process.exit(0)
let registrySrc = fs.readFileSync(registry, 'utf8')
const published = []
const blocked = []

for (const slug of fs.readdirSync(scheduledDir).sort()) {
  const dir = path.join(scheduledDir, slug)
  if (!fs.statSync(dir).isDirectory()) continue
  if (fs.existsSync(path.join(dir, 'PUBLISHED'))) continue
  const metaPath = path.join(dir, 'meta.json')
  const pagePath = path.join(dir, 'page.tsx')
  if (!fs.existsSync(metaPath) || !fs.existsSync(pagePath)) {
    console.warn(`skip ${slug}: needs meta.json and page.tsx`)
    continue
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'))
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date || '')) {
    console.warn(`skip ${slug}: meta.date must be YYYY-MM-DD`)
    continue
  }
  if (meta.date > today) continue

  const target = path.join(root, 'src/app/blog', slug)
  if (fs.existsSync(target) || registrySrc.includes(`'${slug}':`)) {
    console.warn(`skip ${slug}: already exists on the site`)
    continue
  }
  const problems = checkPost(slug)
  if (problems.length) {
    report(problems)
    blocked.push(slug)
    continue
  }
  published.push(slug)
  if (dryRun) continue
  fs.mkdirSync(target, { recursive: true })
  fs.copyFileSync(pagePath, path.join(target, 'page.tsx'))
  const close = registrySrc.lastIndexOf('}')
  registrySrc = `${registrySrc.slice(0, close)}${entryFor(slug, meta)}\n${registrySrc.slice(close)}`
  fs.writeFileSync(path.join(dir, 'PUBLISHED'), `${today}\n`)
}

if (!dryRun && published.length) fs.writeFileSync(registry, registrySrc)
console.log(
  published.length
    ? `${dryRun ? 'Would publish' : 'Published'}: ${published.join(', ')}`
    : 'Nothing due.',
)
if (blocked.length) {
  console.error(`Held back, claims to fix: ${blocked.join(', ')}`)
  if (process.env.GITHUB_OUTPUT)
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `blocked=${blocked.join(',')}\n`,
    )
}
