# SEO implementation and launch checks

## Deployment

- Use the public HTTPS origin in `NEXT_PUBLIC_SITE_URL` at build time and runtime. Supply just the scheme and hostname. A missing origin fails a production build, including a preview build. Local development defaults to localhost only when the variable is blank.
- Set `SITE_ENV=production` on the live deployment. On Vercel the production value of `VERCEL_ENV` suffices when SITE_ENV is blank. A Vercel preview always stays private from indexing. Outside Vercel, leave SITE_ENV blank or set it to staging for non-public deployments. Rebuild separately for each environment. Keep preview access controls enabled where needed.
- Optional `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` take the verification content tokens. Real environment files are unchanged.
- Complete and verify the existing LEGAL_* fields for the publisher before launch. The footer and contact page supply public enquiry channels through `libs/business.ts`. Check the email and WhatsApp number with the breeder because the publisher fields differ. Publisher details are kept separate from structured data.

## Coverage and data flow

| Path | Production policy | Main structured data |
| --- | --- | --- |
| / | Index | WebPage, Organization, ImageObject |
| /dogs | Index, all filters canonicalize here | CollectionPage and ItemList for the public catalog |
| /dogs/[dog_id] | Index each known record | WebPage, Thing and ImageObject when a photo exists |
| /contact | Index | ContactPage |
| /documents | Crawlable, noindex, follow | WebPage |

Each graph references the same Organization and WebSite IDs. Internal pages have a BreadcrumbList. All pages use French, fr_FR for social cards and fr-FR in structured data. The site targets the Doubs near Besançon. The [directory listing](https://www.chiens-de-france.com/eleveurs/spitz-allemand/france/bourgogne-franche-comte?departement=25-doubs) places the breeder in Franois. Nearby departments and French-speaking Switzerland are audiences. No street address, delivery area, coordinates or opening hours were inferred.

The catalog currently has 17 adult-section records and three puppy records. All are public in the source JSON. If draft records are introduced, filter them in `libs/animals.ts` before generating pages, grids, canonicals or the sitemap. Publication does not establish current availability. Check litter dates, reservations and statuses before launch. Profiles use the first known photo, with a generic local social preview for two records without photos. The shared photo is the existing 4928 × 3264 JPEG. Check its crop on each social platform and consider a dedicated 1200 × 630 export.

`libs/seo.ts` stores typed route definitions, intent groups, identity references, geographic coverage and indexing policy. `helpers/seo.ts` builds native metadata, absolute canonical URLs, graphs, robots and sitemap entries. `components/seo/JsonLd.tsx` emits safely escaped JSON on the server. Add new public pages to the pages registry only after their route exists. The breed guide is separate until publication. The existing trophies section links to two matching profiles. For future exhibitions, use the matching profile ID, event, date and documented result. Add a dedicated route only when there is actual content.

No independent puppies or gallery routes exist. The puppy view uses /dogs?category=Chiots. The sitemap lists 23 canonical URLs. No synthetic dates, search actions, offers, rating markup or fabricated locations are generated. FAQ answers remain in server HTML from json/faq.json. The promotional video is decorative. FAQPage, VideoObject and LocalBusiness are omitted. Confirm review provenance, exhibition details, contact channels and any first-person quote before further publication. Unverified contact-page performance figures and the draft quote were replaced with factual regional and breed information.

## Verification

Run from the project root using Node 22.22 or newer and the npm lockfile.

```sh
npm test
npm run lint
npx --no-install tsc --noEmit
npm run build
```

Six Node tests passed. Type checking and ESLint passed. The normal Turbopack build stalled at compilation twice in an environment blocking network access and local socket creation. A separate Next 16.5.1 production build passed with Webpack, an equivalent SVG loader rule and cached Google font responses in a temporary project copy. It used a test HTTPS origin, production indexing, no real environment file and the original Cache Components and partial prefetch settings. This verifies server output. The original Turbopack pipeline and browser appearance still require a network-enabled build and visual check.

In-process Next request checks covered 24 public pages, unique titles and descriptions, a single H1 and main, canonicals, social tags, JSON parsing, graph IDs, local assets, internal links, robots and the exact sitemap set. Three filter requests rendered the expected profiles. Three invalid IDs returned 404 with noindex. No live search validator or real-user performance measurement was run.

1. Repeat the normal build with the deployment settings above. Run `npm start`. Check /robots.txt and /sitemap.xml against the intended hostname. Validate production and preview separately. Keep the legal page crawlable.
2. Check remote photography from a connected machine using the command below. All 18 primary remote URL checks were inconclusive here. Verify that downloads are public images, including smaller thumbnail URLs, and obtain originals or authorized local copies if needed.
3. In [Schema Markup Validator](https://validator.schema.org/) run Fetch URL for the homepage, listing, contact page, legal page and both an adult and puppy profile. Inspect linked IDs and resolve any errors. Repeat indexable URLs in [Rich Results Test](https://search.google.com/test/rich-results) and inspect breadcrumbs where applicable.
4. Verify the live property in Google Search Console and Bing Webmaster Tools. Submit /sitemap.xml and inspect /dogs, its filters and sample profiles. Check the selected canonical and rendered content. View an invalid ID and /documents separately.
5. Check desktop and mobile in a browser with cold caches. Confirm only one WebM downloads per viewport, inspect the poster and hero text, exercise filters, keyboard controls, gallery zoom and scroll animations. The original streams are 1920 × 1080 (about 11 MB) and 720 × 1280 (about 2.6 MB). Portrait phones now select the smaller source. Check LCP and CLS in Lighthouse and field INP once traffic is available.

```sh
node --input-type=commonjs <<'NODE'
const dogs = require('./json/dogs.json')
const pets = [...dogs.male, ...dogs.females, ...require('./json/puppies.json')]
;(async () => {
  for (const pet of pets) {
    if (!pet.images.length) continue
    try {
      const result = await fetch(pet.images[0], { signal: AbortSignal.timeout(15000) })
      console.log(pet.id, result.status, result.headers.get('content-type'))
      await result.body?.cancel()
    } catch (error) {
      console.error(pet.id, error.message)
    }
  }
})()
NODE
```

## File inventory

New implementation files, including the two previously empty SEO files

- `app/robots.ts`
- `app/sitemap.ts`
- `components/seo/JsonLd.tsx`
- `helpers/seo.ts`
- `libs/animals.ts`
- `libs/business.ts`
- `libs/seo.ts`
- `tests/seo.test.mjs`
- `SEO.md`

Updated project files

- `.env.example`
- `app/contact/PageView/PageView.tsx`
- `app/contact/PageView/_sections/BreederProfile/_components/ProfileParams/ProfileParams.tsx`
- `app/contact/PageView/_sections/BreederProfile/_components/QuoteCard/QuoteCard.tsx`
- `app/contact/PageView/_sections/BreederProfile/_components/UpperProfile/UpperProfile.tsx`
- `app/contact/PageView/_sections/ContactInfo/ContactInfo.tsx`
- `app/contact/page.tsx`
- `app/documents/page.tsx`
- `app/dogs/[dog_id]/page.tsx`
- `app/dogs/[dog_id]/page/PageView.tsx`
- `app/dogs/[dog_id]/page/_components/Specs/Specs.tsx`
- `app/dogs/[dog_id]/page/libs.ts`
- `app/dogs/page.tsx`
- `app/dogs/page/PageView.tsx`
- `app/dogs/page/_sections/DogGrid/DogCard/DogCard.tsx`
- `app/dogs/page/_sections/DogGrid/DogGrid.tsx`
- `app/dogs/page/_sections/Filters/Filters.tsx`
- `app/layout.tsx`
- `app/layout_sections/Footer/_sections/BrandIndentity/BrandIndentity.tsx`
- `app/layout_sections/Footer/_sections/Navigation/Navigation.tsx`
- `app/layout_sections/Footer/_sections/Navigation/libs.ts`
- `app/layout_sections/Header/_components/HeaderWrapper/HeaderWrapper.tsx`
- `app/layout_sections/Header/_sections/ContactNav/ContactNav.tsx`
- `app/layout_sections/Header/_sections/PagesNav/PagesNav.tsx`
- `app/layout_sections/LayoutOverlays/_components/NotificationBar/_components/NotificationPopUp/NotificationPopUp.tsx`
- `app/page.tsx`
- `app/page/_sections/CardStack/Card/Card.tsx`
- `app/page/_sections/CardStack/CardStack.tsx`
- `app/page/_sections/Comments/Comments.tsx`
- `app/page/_sections/FAQ/FAQ.tsx`
- `app/page/_sections/FAQ/style.module.scss`
- `app/page/_sections/Hero/_components/LeftImages/LeftImages.tsx`
- `app/page/_sections/Hero/_components/RightImages/RightImages.tsx`
- `app/page/_sections/Hero/_components/VideoPlayer/VideoPlayer.tsx`
- `app/page/_sections/IntroductionParagrah/IntroductionParagrah.tsx`
- `app/page/_sections/PuppiesLead/PuppiesLead.tsx`
- `components/ImageSlider/ImageSlider.tsx`
- `components/ImageSlider/_components/CardPagination/CardPagination.tsx`
- `components/ImageSlider/_components/Feed/Feed.tsx`
- `components/ImageSlider/_components/Switchers/Switchers.tsx`
- `components/animations/CentralizedProgressLoading/CentralizedProgressLoading.tsx`
- `components/animations/Lens/Lens.tsx`
- `components/animations/Texts/RaisingText/RaisingText.tsx`
- `components/animations/Texts/RaisingText/style.module.scss`
- `components/animations/Texts/SplitText/SplitText.tsx`
- `components/animations/Texts/SplitText/style.module.scss`
- `components/sections/Contact/Contact.tsx`
- `components/sections/Contact/_components/BottomBar/BottomBar.tsx`
- `components/sections/Trophies/Trophies.tsx`
- `fonts/fonts.ts`
- `package.json`
- `types/Filters.ts`
