import {
  FIRST_TOUCH_UP_NOTE,
  TOUCH_UPS_PATH,
  touchUpsFor,
} from '@/lib/touch-ups'
import {
  ArrowPathIcon,
  CheckBadgeIcon,
  ClipboardDocumentCheckIcon,
  CurrencyDollarIcon,
  HeartIcon,
  ShieldExclamationIcon,
} from '@heroicons/react/24/outline'
import { type ComponentType, type FC, type ReactNode } from 'react'
import { Container } from '../container'
import { Link } from '../link'
import type { ServiceData } from './service-data'
import { TouchUpList } from './touch-up-list'

interface ServiceDetailProps {
  data: ServiceData
  className?: string
}

type BgVariant = 'primary' | 'primary-950'
const opposite = (variant: BgVariant): BgVariant =>
  variant === 'primary' ? 'primary-950' : 'primary'

/**
 * Walks every full-bleed section ServiceDetail can render — serviceOptions, touch-up prices, then the main prep/process/aftercare block — each
 * taking the opposite tone of whatever precedes it, starting from the
 * (always bg-primary) header. This is what keeps two identically-coloured
 * sections from ever landing back to back, even on pages that render more
 * than one of these optional blocks. ServicePage continues this same chain
 * one step further for the testimonial's colour.
 */
const getSectionVariants = (data: ServiceData) => {
  let last: BgVariant = 'primary'
  let serviceOptionsVariant: BgVariant | undefined

  if (data.serviceOptions) {
    serviceOptionsVariant = opposite(last)
    last = serviceOptionsVariant
  }

  let touchUpsVariant: BgVariant | undefined
  if (data.touchUpsSeparate) {
    touchUpsVariant = opposite(last)
    last = touchUpsVariant
  }

  return {
    serviceOptionsVariant,
    touchUpsVariant,
    detailVariant: opposite(last),
  }
}

export const getServiceDetailBgVariant = (data: ServiceData): BgVariant =>
  getSectionVariants(data).detailVariant

const ServiceDetail: FC<ServiceDetailProps> = ({ data, className = '' }) => {
  const { serviceOptionsVariant, touchUpsVariant, detailVariant } =
    getSectionVariants(data)
  const detailBgClass =
    detailVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : 'bg-primary'
  const serviceOptionsBgClass =
    serviceOptionsVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : 'bg-primary'
  const touchUpsBgClass =
    touchUpsVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : 'bg-primary'
  const renderSection = (
    title: string,
    Icon: ComponentType<{ className?: string }>,
    content: ReactNode,
    variant: 'light' | 'dark' | 'darker' = 'light',
  ) => {
    if (variant === 'light') {
      return (
        <div className="rounded-2xl bg-gray-200 p-6 ring-1 ring-primary-100">
          <h3 className="flex items-center gap-2 text-lead text-primary">
            <Icon className="h-5 w-5 text-secondary" aria-hidden="true" />
            {title}
          </h3>
          <div className="prose mt-3 max-w-none text-gray-600">{content}</div>
        </div>
      )
    }
    const cardBgClass =
      variant === 'darker' ? 'bg-primary-950' : 'bg-primary-800'
    return (
      <div
        className={`rounded-lg ${cardBgClass} p-6 ring-1 ring-secondary-700`}
      >
        <h3 className="flex items-center gap-2 text-lead text-light">
          <Icon className="h-5 w-5 text-secondary-300" aria-hidden="true" />
          {title}
        </h3>
        <div className="prose prose-invert mt-3 max-w-none text-light/80">
          {content}
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      {data.serviceOptions && (
        <div className={`${serviceOptionsBgClass} py-28 sm:py-36`}>
          <Container>
            <h3 className="text-lead text-light">
              {data.serviceOptionsHeading ?? 'Choose Your Service'}
            </h3>
            <div
              className={`mt-6 grid grid-cols-1 items-start gap-6 ${data.serviceOptions.length === 1 ? 'max-w-md' : data.serviceOptions.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}
            >
              {data.serviceOptions.map((option) => (
                <div
                  key={option.name}
                  className="rounded-lg bg-primary-800 p-6 ring-1 ring-secondary-700 transition-colors hover:bg-primary-700 hover:ring-secondary-500"
                >
                  <h4 className="text-lead text-light">{option.name}</h4>
                  <div className="mt-1 text-lead text-light">
                    {option.price}
                  </div>
                  <div className="prose prose-invert mt-2 text-light/70">
                    {option.description}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </div>
      )}

      {data.touchUpsSeparate && (
        <div className={`${touchUpsBgClass} py-20 sm:py-24`}>
          <Container>
            <div className="max-w-2xl">
              <h2 className="text-lead text-light">Touch-Up Prices</h2>
              <p className="mt-4 text-body text-gray-100">
                {FIRST_TOUCH_UP_NOTE}
              </p>
              <TouchUpList items={touchUpsFor(data.slug)} />
              <Link
                href={TOUCH_UPS_PATH}
                className="mt-6 inline-block text-body font-semibold text-light"
              >
                All touch-up prices <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Container>
        </div>
      )}

      <div className={`relative ${detailBgClass} py-28 sm:py-36`}>
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2">
            {renderSection(
              'How to Prepare',
              ClipboardDocumentCheckIcon,
              data.preparation,
            )}
            {renderSection('Process', ArrowPathIcon, data.process)}
            {renderSection('Aftercare Instructions', HeartIcon, data.aftercare)}
            {data.benefits &&
              renderSection('Results', CheckBadgeIcon, data.benefits)}
          </div>

          {(data.contraindications || data.policyNotice) && (
            <div
              className={
                data.contraindications && data.policyNotice
                  ? 'mt-14 grid grid-cols-1 items-start gap-8 sm:grid-cols-2'
                  : 'mt-14'
              }
            >
              {data.contraindications &&
                renderSection(
                  data.avoidHeading ?? 'Who Should Avoid This',
                  ShieldExclamationIcon,
                  <>
                    {data.avoidIntro ??
                      (data.avoidService && (
                        <p>
                          Please don&apos;t book {data.avoidService} if any of
                          these apply to you. If you&apos;re not sure, ask me
                          before booking.
                        </p>
                      ))}
                    {data.contraindications}
                  </>,
                  'darker',
                )}
              {data.policyNotice &&
                renderSection(
                  'Booking Policy',
                  CurrencyDollarIcon,
                  data.policyNotice,
                  'dark',
                )}
            </div>
          )}
        </Container>
      </div>
    </div>
  )
}

export default ServiceDetail
