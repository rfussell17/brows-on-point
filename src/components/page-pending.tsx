import { Container } from '@/components/container'
import { Link } from '@/components/link'
import { ACUITY_URL } from '@/lib/site'

/**
 * Placeholder for a route that exists (so redirects/sitemap/nav have a real
 * destination) but whose real copy is scheduled for a later Phase 2 build-order
 * slot — see BUILD-BRIEF.md §5.4. Not a <Blocked /> case: nothing here is a
 * missing fact, it's just not this page's turn yet.
 */
export function PagePending({ title, note }: { title: string; note?: string }) {
  return (
    <div className="bg-primary-light py-28 sm:py-36">
      <Container>
        <h1 className="text-display text-primary">{title}</h1>
        <p className="mt-6 max-w-2xl text-body text-gray-600">
          {note ??
            "This page's content is scheduled in the Phase 2 build order and hasn't been written yet."}
        </p>
        <div className="mt-8">
          <Link
            href={ACUITY_URL}
            className="inline-flex rounded-md bg-accent px-3.5 py-2.5 text-body font-semibold text-accent-ink shadow-sm hover:bg-accent-hover"
          >
            Book Now
          </Link>
        </div>
      </Container>
    </div>
  )
}
