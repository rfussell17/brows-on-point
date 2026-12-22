import { ACUITY_URL } from '@/lib/site'
import Link from 'next/link'
import type { FC, ReactNode } from 'react'
import { Container } from './container'

interface CallToActionProps {
  title: string | ReactNode
  primaryButton?: {
    text: string
    href: string
  }
  secondaryButton?: {
    text: string
    href: string
  }
  className?: string
  bgVariant?: 'primary' | 'primary-950'
}

const CallToAction: FC<CallToActionProps> = ({
  title,
  primaryButton,
  secondaryButton,
  className = '',
  bgVariant = 'primary',
}) => {
  const bgClass =
    bgVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : 'bg-primary'

  return (
    <div className={`${bgClass} py-28 sm:py-36 ${className}`}>
      <Container>
        <div className="lg:flex lg:items-center lg:justify-between">
          <h2 className="text-heading text-light">{title}</h2>
          <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
            {primaryButton && (
              <Link
                href={primaryButton.href}
                className={`rounded-md px-3.5 py-2.5 text-body font-semibold shadow-sm ${primaryButton.href === ACUITY_URL ? 'bg-accent text-accent-ink hover:bg-accent-hover' : 'bg-light text-primary hover:bg-primary-50'} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light`}
              >
                {primaryButton.text}
              </Link>
            )}
            {secondaryButton && (
              <Link
                href={secondaryButton.href}
                className="text-body font-semibold text-light"
              >
                {secondaryButton.text} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </div>
  )
}

export default CallToAction
