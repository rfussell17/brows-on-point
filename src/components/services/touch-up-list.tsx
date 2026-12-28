import type { touchUpGroups } from '@/lib/touch-ups'

/** Touch-up names and prices, shared by /touch-ups and the service pages. */
export function TouchUpList({
  items,
}: {
  items: (typeof touchUpGroups)[number]['items']
}) {
  return (
    <dl className="mt-6 divide-y divide-secondary-700 border-y border-secondary-700">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex items-baseline justify-between gap-6 py-5"
        >
          <dt className="text-body font-semibold text-light">
            {item.name}
            {item.detail && (
              <span className="mt-1 block font-normal text-light/70">
                {item.detail}
              </span>
            )}
          </dt>
          <dd className="text-lead text-light">{item.price}</dd>
        </div>
      ))}
    </dl>
  )
}
