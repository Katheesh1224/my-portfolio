# Rexton portfolio verification — 29 November 2026

Local preview: http://localhost:3001. No deployment or commits performed.

## Automated verification

- Full test suite: 11 suites, 50 tests passed.
- Production build compiled successfully. Main JavaScript approximately 114.52 kB gzip; CSS approximately 8.95 kB gzip. These are bundle sizes, not a Lighthouse score.
- Final review found four important issues. Added regression tests that reproduced each issue, then fixed slide-link focus loss, route/metadata disagreement, malformed email-domain acceptance and unhandled case-study gallery failures. Shared process/CTA media now use the same artwork fallback.
- Menu focus/escape/route cleanup, hash scrolling, route rendering, career/project navigation, accordion behavior, carousel wrapping/touch/list changes, contact encoding/pending/network/server failures and honest local email drafting have coverage.

## Browser verification

- Checked 15 routes at 390, 768, 1024 and 1440 widths: 60 route/layout checks, one h1 per route, no horizontal document overflow.
- Compared live Rexton and implementation at matched 1440×1000 and 390×844. Screenshots in output/playwright are ignored local review artifacts.
- Inspected full home scroll, section transitions, collage, expanded expertise, staggered projects, scaling process media, strengths, FAQ, career/development cards and CTA/footer.
- Verified mobile menu, project navigation, consecutive arrow presses from a slide link, local invalid submission and valid prepared-email link. No email was sent.
- Back returned to the homepage and its browser-restored position; Forward returned to Contact at the top. About's development hash reached its section. Case-study navigation/reloads and unknown routes render correctly on the local server.
- Final preview console contained no captured errors or warnings. Images loaded successfully. Native document scrolling remains in use.
- Reduced-motion behavior verified through matching component tests and CSS; this browser exposes viewport emulation, not reduced-motion or text-only zoom emulation. Independent OS reduced-motion and 200% text-only zoom were not performed. Narrow responsive layouts were checked directly.

## Content and asset boundaries

- Four CV roles retain exact periods, including concurrent current positions and separate Velxgen internship/engineer entries. The two Velxgen roles are visually connected.
- Seven projects, education study/graduation labels and seven professional development entries are data-driven. No testimonials, ratings, fabricated outcomes or referee details were added.
- Genuine screenshots: TicketyBoo (public homepage), Gynecology, Appointment Booking and the existing portfolio. MyUOJ, VELX-POS and Complaint Management use original abstract artwork until genuine screenshots are supplied.
- The hero uses the user's portrait with extracted background. Rexton's agency copy, stock person, prices and testimonials are replaced with personal CV-backed content. This is a close personal adaptation rather than a pixel-identical copy.
- Supplied PDF and source images are preserved. Public resume matches the supplied CV by SHA-256.

## Hosting checks deferred to deployment

Netlify build configuration, hidden form contract, SPA redirect, sitemap and downloadable PDF are present in the production output. Live form detection, confirmed delivery and hosted deep-link responses require deployment. Local mode prepares email; Netlify mode submits the URL-encoded form and only reports delivery after a successful response. Route metadata is client-rendered; crawlers that do not execute JavaScript receive the static homepage metadata.

The inherited CRA dependency audit and outdated Browserslist data were not changed through a broad dependency migration.
