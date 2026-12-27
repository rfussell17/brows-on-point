import {
  browTintWaxShapeData,
  lashAndBrowTintingServiceData,
  lashServiceData,
  microbladingServiceData,
  permanentEyelinerServiceData,
  powderBrowsServiceData,
  rfSkinTighteningData,
  salineRemovalServiceData,
  sensitiveTeethWhiteningServiceData,
  teethWhiteningServiceData,
  toothGemsServiceData,
  type ServiceData,
} from '@/components/services/service-data'
import Link from 'next/link'

/**
 * One short section per main service, each linking to its own page. Prices come
 * from the service data so they can't drift; `price` overrides only the ones
 * that are too long to show here.
 */
const services: Array<{
  service: ServiceData
  name: string
  price?: string
  description: string
}> = [
  {
    service: lashServiceData,
    name: 'Lash Lift and Tint',
    description:
      'My specialty. I lift and curl your natural lashes from the root, then tint them darker, with no extensions and no daily curling. Choose Keratin for a natural curl, my signature BOMB lift for more drama, or Korean for a softer, more relaxed curl. The tint is always included, and results last 6-12 weeks.',
  },
  {
    service: browTintWaxShapeData,
    name: 'Eyebrow Tinting and Shaping',
    description:
      'A tint darkens and defines your own brow hair, and I shape the line with a fine blade in the same appointment. There are no needles and no downtime, and the tint holds for 3-6 weeks. It’s an easy way to try a fuller brow before you think about permanent makeup.',
  },
  {
    service: microbladingServiceData,
    name: 'Microblading',
    description:
      'I use a fine hand tool to draw hair-like strokes that follow your natural growth. It suits brows that are sparse, uneven or over-tweezed. We map and agree on the shape before any pigment goes in, and results last 1-2 years.',
  },
  {
    service: powderBrowsServiceData,
    name: 'Powder Brows',
    description:
      'Soft, shaded colour across the whole brow, a lot like brow powder or pomade that’s already on when you wake up. It works well on oily and combination skin, and it’s a good fit if you fill your brows in every day. Results last 2-3 years.',
  },
  {
    service: permanentEyelinerServiceData,
    name: 'Permanent Eyeliner',
    // The lower liner on its own costs less than the $199 in the service data.
    price: 'Upper $199, lower $120',
    description:
      'A thin line tattooed right where your lashes grow, for soft, subtle definition that stays put through swimming and workouts. Choose an upper lash line enhancement or a lower eyeliner. Results last 2-3 years.',
  },
  {
    service: teethWhiteningServiceData,
    name: 'Teeth Whitening',
    price: 'From $99',
    description:
      'In-studio cosmetic whitening, with results you can see after one session. Choose a Basic or longer Ultra session, or ask me about the 24K gold option. Results last up to 6 months.',
  },
]

const moreServices: Array<{ service: ServiceData; name: string }> = [
  { service: lashAndBrowTintingServiceData, name: 'Lash tinting' },
  { service: toothGemsServiceData, name: 'Swarovski tooth gems' },
  { service: sensitiveTeethWhiteningServiceData, name: '24K gold whitening' },
  { service: salineRemovalServiceData, name: 'Saline tattoo and PMU removal' },
  { service: rfSkinTighteningData, name: 'RF skin tightening' },
]

interface DetailRowProps {
  bgVariant?: 'primary' | 'primary-950'
}

const DetailRow: React.FC<DetailRowProps> = ({ bgVariant = 'primary' }) => {
  const bgClass =
    bgVariant === 'primary-950'
      ? 'bg-primary-950 ring-1 ring-inset ring-secondary-700'
      : 'bg-primary'

  return (
    <div className={`${bgClass} py-28 sm:py-36`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl lg:mx-0">
          <h2 className="text-heading text-light">Less to Do in the Morning</h2>
          <p className="mt-6 text-body text-gray-100">
            Most of what I do has one goal: you wake up already looking put
            together. Clients come to me from Kelowna, West Kelowna, Peachland
            and Lake Country for lashes, brows and permanent makeup. Here’s a
            closer look:
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-xl grid-cols-1 gap-x-12 gap-y-14 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          {services.map(({ service, name, price, description }) => (
            <section
              key={service.slug}
              className="flex flex-col border-t border-secondary-700 pt-6"
            >
              <h3 className="text-lead font-semibold text-light">{name}</h3>
              <p className="mt-1 text-body text-secondary-300">
                {price ?? service.price}
              </p>
              <p className="mt-4 flex-auto text-body text-gray-100">
                {description}
              </p>
              <p className="mt-4">
                <Link
                  href={`/${service.slug}`}
                  className="text-body font-semibold text-light"
                >
                  More about {name.toLowerCase()}
                  <span aria-hidden="true"> →</span>
                </Link>
              </p>
            </section>
          ))}
        </div>
        <div className="mx-auto mt-16 max-w-xl lg:mx-0 lg:max-w-none">
          <h3 className="text-lead font-semibold text-light">I also offer</h3>
          <ul className="mt-4 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap">
            {moreServices.map(({ service, name }) => (
              <li key={service.slug}>
                <Link
                  href={`/${service.slug}`}
                  className="text-body text-light underline decoration-secondary-500 underline-offset-4"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default DetailRow
