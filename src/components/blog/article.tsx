// Branded building blocks for blog posts: stat rows, callouts, pull quotes,
// comparison tables, step timelines and photos. Each sits inside the post's
// `prose` body, so they opt out with `not-prose` and style themselves.
import { altFor } from '@/lib/image-alt'
import Image from 'next/image'
import type { ReactNode } from 'react'

export function StatRow({
  stats,
  label,
}: {
  stats: Array<{ value: string; label: string }>
  label?: string
}) {
  return (
    <div
      className="wide not-prose my-12 grid grid-cols-2 gap-6 rounded-2xl bg-primary px-6 py-8 text-light sm:grid-cols-4"
      aria-label={label}
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          <div className="text-3xl sm:text-4xl font-serif leading-none text-light">
            {stat.value}
          </div>
          <div className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-secondary-200">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Callout({
  label,
  children,
  tone = 'soft',
}: {
  label: string
  children: ReactNode
  tone?: 'soft' | 'dark'
}) {
  const dark = tone === 'dark'
  return (
    <aside
      className={`not-prose my-10 rounded-2xl p-6 sm:p-7 ${dark ? 'bg-secondary-800 text-light' : 'bg-secondary-50 text-primary ring-1 ring-secondary-100'}`}
      aria-label={label}
    >
      <div
        className={`text-[0.7rem] font-semibold uppercase tracking-[0.15em] ${dark ? 'text-secondary-200' : 'text-secondary-600'}`}
      >
        {label}
      </div>
      <div
        className={`mt-3 space-y-2 text-body leading-relaxed [&_li]:ml-5 [&_li]:mt-1.5 [&_ol]:list-decimal [&_strong]:font-semibold [&_ul]:list-disc ${dark ? '[&_a]:text-secondary-100 [&_a]:underline' : '[&_a]:font-semibold [&_a]:text-secondary-600'}`}
      >
        {children}
      </div>
    </aside>
  )
}

/** A key line from the post itself, set large. Not attributed to a client. */
export function PullQuote({
  children,
  cite,
}: {
  children: ReactNode
  cite?: ReactNode
}) {
  return (
    <figure className="not-prose my-12 border-l-[3px] border-secondary-400 pl-6">
      <blockquote className="text-2xl font-serif italic leading-snug text-primary sm:text-[1.75rem]">
        {children}
      </blockquote>
      {cite && (
        <figcaption className="mt-3 text-small text-gray-500">
          {cite}
        </figcaption>
      )}
    </figure>
  )
}

export function CompareTable({
  caption,
  columns,
  rows,
}: {
  caption?: string
  columns: string[]
  rows: ReactNode[][]
}) {
  return (
    <div className="wide not-prose my-12 overflow-x-auto rounded-2xl ring-1 ring-primary-100">
      <table className="w-full border-collapse text-left text-[0.95rem]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-primary text-light">
            {columns.map((col, i) => (
              <th
                key={i}
                scope="col"
                className="px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.1em]"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className={r % 2 ? 'bg-primary-50' : 'bg-light'}>
              {row.map((cell, c) =>
                c === 0 ? (
                  <th
                    key={c}
                    scope="row"
                    className="px-4 py-3 align-top font-semibold text-primary"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3 align-top text-gray-700">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Timeline({
  steps,
}: {
  steps: Array<{ when: string; title: string; body: ReactNode }>
}) {
  return (
    <ol className="not-prose my-10 space-y-0">
      {steps.map((step, i) => (
        <li key={step.when} className="relative flex gap-5 pb-8 last:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[1.125rem] top-10 h-[calc(100%-2.5rem)] w-px bg-secondary-200"
            />
          )}
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary text-small font-semibold text-light">
            {i + 1}
          </span>
          <div className="pt-1">
            <div className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-secondary-600">
              {step.when}
            </div>
            <div className="text-xl mt-1 font-serif text-primary">
              {step.title}
            </div>
            <div className="mt-2 text-body leading-relaxed text-gray-700 [&_li]:ml-5 [&_li]:mt-1 [&_ul]:list-disc">
              {step.body}
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Photo({
  src,
  caption,
  alt,
  square = false,
}: {
  src: string
  caption?: ReactNode
  alt?: string
  square?: boolean
}) {
  return (
    <figure className="wide not-prose mx-auto my-12 max-w-4xl">
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-primary-50 ${square ? 'aspect-square' : 'aspect-[4/3]'}`}
      >
        <Image
          src={src}
          alt={alt ?? altFor(src, '')}
          fill
          quality={85}
          sizes="(min-width: 1024px) 56rem, 100vw"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-small text-gray-500">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export function PhotoPair({
  photos,
}: {
  photos: [{ src: string; caption?: string }, { src: string; caption?: string }]
}) {
  return (
    <div className="wide not-prose mx-auto my-12 grid max-w-4xl gap-4 sm:grid-cols-2">
      {photos.map((p) => (
        <figure key={p.src}>
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-primary-50">
            <Image
              src={p.src}
              alt={altFor(p.src, '')}
              fill
              quality={85}
              sizes="(min-width: 1024px) 28rem, 50vw"
              className="object-cover"
            />
          </div>
          {p.caption && (
            <figcaption className="mt-2 text-small text-gray-500">
              {p.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}
