import Image from 'next/image'

interface TestimonialProps {
  /** Alternates against whatever section precedes this one, so two identically-coloured dark sections never land back to back. */
  bgVariant?: 'primary' | 'primary-950'
}

const TestimonialMakeup: React.FC<TestimonialProps> = ({
  bgVariant = 'primary',
}) => {
  const bgClass = bgVariant === 'primary-950' ? 'bg-primary-950' : 'bg-primary'
  const sectionRingClass =
    bgVariant === 'primary-950' ? 'ring-1 ring-inset ring-secondary-700' : ''

  return (
    <section
      className={`relative isolate overflow-hidden ${bgClass} ${sectionRingClass} px-6 lg:px-8`}
    >
      <div className="relative mx-auto max-w-2xl py-28 sm:py-36 lg:max-w-7xl">
        {/* Background Elements */}
        <div
          className={`absolute inset-y-0 right-1/2 -z-10 mr-12 w-[150vw] origin-bottom-left skew-x-[-30deg] ${bgClass} shadow-xl shadow-primary-600/10 ring-1 ring-secondary sm:mr-20 md:mr-0 lg:right-full lg:-mr-36 lg:origin-center`}
        />

        {/* Testimonial Content */}
        <figure className="grid grid-cols-1 items-center gap-x-6 gap-y-8 lg:gap-x-10">
          {/* Testimonial Quote */}
          <div className="relative col-span-2 px-4 sm:px-6 lg:col-start-1 lg:row-start-2 lg:px-0">
            <blockquote className="text-lead text-light">
              <p>
                “Jamie does amazing work, and is absolutely wonderful. She is
                definitely a perfectionist who takes great pride in all of her
                services. Her studio is very welcoming, clean and comfortable.
                She has very reasonable prices, and the great quality. I would
                totally recommend her to anyone!”
              </p>
            </blockquote>
          </div>

          {/* Profile Image */}
          <div className="col-end-1 w-16 lg:row-span-4 lg:w-72">
            <Image
              alt="Carly M., Brows on Point client"
              src="/testimonials/testimonials-carly-portrait-01.png"
              width={1000}
              height={1000}
              className="rounded-xl bg-gray-100"
              sizes="(min-width: 1024px) 288px, 64px"
            />
          </div>

          {/* Figcaption */}
          <figcaption className="text-body lg:col-start-1 lg:row-start-3">
            <div className="font-fancy text-quote text-light">Carly M.</div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default TestimonialMakeup
