// Descriptive alt text for every photo, keyed by its public path.
// Describe what the photo shows; no promised results. Add a line for each new photo.
const S = '/services'

export const IMAGE_ALT: Record<string, string> = {
  // Lashes
  [`${S}/lashes/lashes-lift-bomb-before-after-01.jpg`]:
    'Lash lift before and after: straight lashes on top, lifted and tinted lashes below',
  [`${S}/lashes/lashes-lift-bomb-before-after-02.jpg`]:
    'Lash lift before and after on a blue eye, natural lashes on top and lifted lashes below',
  [`${S}/lashes/lashes-lift-bomb-before-after-03.jpg`]:
    'Lash lift and tint before and after on a hazel eye',
  [`${S}/lashes/lashes-lift-keratin-before-after-01.jpg`]:
    'Keratin lash lift before and after on a brown eye',
  [`${S}/lashes/lashes-lift-keratin-before-after-02.jpg`]:
    'Keratin lash lift before and after on a blue eye',

  // Permanent makeup
  [`${S}/permanent-makeup/permanent-makeup-eyeliner-before-after-01.jpg`]:
    'Permanent eyeliner before and after on a green eye, with a soft line along the upper lashes',
  [`${S}/permanent-makeup/permanent-makeup-eyeliner-closeup-01.jpg`]:
    'Close-up of permanent eyeliner along the upper lash line of a brown eye',
  [`${S}/permanent-makeup/permanent-makeup-microblading-before-after-01.jpg`]:
    'Microblading before and after: sparse brow on top, fuller hair-stroke brow below',
  [`${S}/permanent-makeup/permanent-makeup-microblading-before-after-02.jpg`]:
    'Microblading before and after: light brow on top, defined hair-stroke brow below',
  [`${S}/permanent-makeup/permanent-makeup-microblading-before-after-03.jpg`]:
    'Microblading before and after, showing the mapped brow outline and the finished hair strokes',
  [`${S}/permanent-makeup/permanent-makeup-microblading-closeup-01.jpg`]:
    'Front view of a client’s eyes and microbladed brows',
  [`${S}/permanent-makeup/permanent-makeup-microblading-healed-01.jpg`]:
    'Healed microblading brow, seen from the side',
  [`${S}/permanent-makeup/permanent-makeup-powder-brows-before-after-01.jpg`]:
    'Powder brows before and after: light brow on top, soft shaded brow below',
  [`${S}/permanent-makeup/permanent-makeup-powder-brows-before-after-02.jpg`]:
    'Powder brows before and after on a client with brown eyes',
  [`${S}/permanent-makeup/permanent-makeup-powder-brows-before-after-03.jpg`]:
    'Powder brows before and after on a closed eye',
  [`${S}/permanent-makeup/permanent-makeup-powder-brows-healed-01.jpg`]:
    'Healed powder brow, close-up from the side',
  [`${S}/permanent-makeup/permanent-makeup-removal-saline-before-after-01.jpg`]:
    'Saline removal before and after on a dark brow tattoo',
  [`${S}/permanent-makeup/permanent-makeup-removal-saline-before-after-02.jpg`]:
    'Saline removal before and after on an older brow tattoo',
  [`${S}/permanent-makeup/permanent-makeup-removal-saline-emergency-healing-01.jpg`]:
    'Saline brow tattoo removal photos labelled before removal, after removal, healing day 5 and healing day 11',

  // Skin
  [`${S}/skin-tightening/skin-tightening-treatment-closeup-01.jpg`]:
    'Client lying back with eyes closed while a handheld device is used on the forehead',

  // Smile
  [`${S}/smile/smile-teeth-whitening-basic-before-after-01.jpg`]:
    'Teeth whitening before and after: teeth with a cheek retractor on top, smile after treatment below',
  [`${S}/smile/smile-teeth-whitening-basic-before-after-02.jpg`]:
    'Teeth whitening before and after with a pink cheek retractor and a smile',
  [`${S}/smile/smile-teeth-whitening-basic-before-after-03.jpg`]:
    'Teeth whitening before and after, retractor view and smiling view',
  [`${S}/smile/smile-teeth-whitening-basic-before-after-04.jpg`]:
    'Teeth whitening before and after on a smiling client',
  [`${S}/smile/smile-teeth-whitening-before-after-01.jpg`]:
    'Close-up of front teeth before and after whitening',
  [`${S}/smile/smile-teeth-whitening-ultra-before-after-01.jpg`]:
    'Teeth whitening before and after, close-up of the front teeth and smile',
  [`${S}/smile/smile-teeth-whitening-ultra-before-after-02.jpg`]:
    'Teeth whitening before and after with a cheek retractor and a smile',
  [`${S}/smile/smile-teeth-whitening-ultra-before-after-03.jpg`]:
    'Teeth whitening before and after, retractor view on top and smile below',
  [`${S}/smile/smile-tooth-gem-closeup-01.jpg`]:
    'Close-up of crystal tooth gems on an upper tooth',
  [`${S}/smile/smile-tooth-gem-closeup-02.jpg`]:
    'Smile with a single blue crystal tooth gem',
  [`${S}/smile/smile-tooth-gem-closeup-05.jpg`]:
    'Smiling client with a small crystal tooth gem on an upper tooth',
  [`${S}/smile/smile-tooth-gem-closeup-09.jpg`]:
    'Smile with a clear crystal tooth gem on an upper tooth',

  // Studio
  '/about/about-jamie-working-04.jpg':
    'Jamie doing a permanent makeup brow treatment at the Brows on Point studio in West Kelowna',
  '/about/about-jamie-working-05.jpg':
    'Jamie working on a client’s brows at Brows on Point',

  // Jamie's blog photos (from her email, 2026-12-20). See public/blog/jamie/README.md
  '/blog/jamie/teeth-whitening-before-after-01.jpg':
    'Teeth whitening before and after: teeth in a cheek retractor on top, whiter smile below',
  '/blog/jamie/teeth-whitening-before-after-02.jpg':
    'Teeth whitening before and after with a pink cheek retractor on top and the brighter smile below',
  '/blog/jamie/teeth-whitening-before-after-03.jpg':
    'Teeth whitening before and after on a client with a nose ring',
  '/blog/jamie/teeth-whitening-before-after-04.jpg':
    'Teeth whitening before and after, side by side',
  '/blog/jamie/teeth-whitening-before-after-05.jpg':
    'Teeth whitening before and after: yellowed teeth in a pink retractor on top, lighter teeth below',
  '/blog/jamie/teeth-whitening-before-after-06.jpg':
    'Teeth whitening before and after on a client with a lip piercing',
  '/blog/jamie/teeth-whitening-before-after-07.jpg':
    'Teeth whitening before and after: teeth in a pink retractor on top, brighter smile below',
  '/blog/jamie/lash-lift-closeup-01.jpg':
    'Close-up of lifted lashes on a blue eye after a lash lift',
  '/blog/jamie/permanent-eyeliner-fresh-01.jpg':
    'Close-up of a freshly done lash line enhancement',
  '/blog/jamie/brows-before-after-01.jpg':
    'Brows before and after, with lifted lashes in the after photo',
  '/blog/jamie/microblading-brows-fresh-01.jpg':
    'Fresh hair-stroke brows on a client with closed eyes',
  '/blog/jamie/brows-fresh-01.jpg':
    'Freshly done soft shaded brows, seen from above',
  '/blog/jamie/tooth-gems-01.jpg':
    'Smile with three small crystal tooth gems on the upper teeth',
}

/** Alt text for a photo, falling back to the given label. */
export function altFor(src: string, fallback: string): string {
  return IMAGE_ALT[src] ?? fallback
}
