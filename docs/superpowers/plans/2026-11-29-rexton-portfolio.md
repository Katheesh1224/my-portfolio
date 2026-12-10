# Rexton Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Gobikatheesh's portfolio to closely match Rexton's multi-page design, using CV-backed engineering experience and project case studies.

**Architecture:** Retain the existing React application, React Router, Framer Motion, and Netlify hosting path. Separate career/project content from presentation, share a route layout and a small set of interaction components, and replace the old compiled utility styles with scoped CSS. Match the reference through measured typography, imagery, section composition, and responsive motion; do not migrate frameworks.

**Tech Stack:** React 18.3.1; React Router 7.0.1; Framer Motion 11.11.17; react-helmet 6.1.0; react-icons 5.3.0; react-scripts 5.0.1; plain CSS; Jest with React Testing Library as development-only additions; Netlify Forms when deployed.

**Spec:** `docs/superpowers/specs/2026-11-29-rexton-portfolio-design.md`

## Global Constraints

- Match Rexton's design closely across desktop, tablet, and mobile, rather than simply applying its colors to the current layout.
- Use the supplied CV over older source copy when role titles, dates, education, or project emphasis differ. Preserve overlapping jobs without adding their durations together.
- All supplied CV dates labelled Present remain Present; do not infer that overlapping roles are part time. The CV's Velxgen Software Engineer title replaces the existing part-time title.
- No invented client endorsements, star ratings, commercial pricing, user counts, performance improvements, availability claims, or project URLs.
- Retain React 18.3.1, React Router 7.0.1, Framer Motion 11.11.17, react-helmet, react-icons, and react-scripts 5.0.1. Use scoped plain CSS for the redesign; no framework migration, Webflow runtime, CMS, new animation library, or backend application is needed.
- Keep document scrolling native. Remove the old nested full-height scroll container from the active page tree. No scroll hijacking or forced cursor effects.
- The supplied CV is the content source. Preserve the existing `public/GobikatheeshCV_FullStack.pdf` and its external workspace update; do not copy, replace, or edit the PDF as part of the application rewrite.
- This document is a plan, not authorization to publish. Implementation and publication are separate later actions.

## Review Focus

1. Direct route entry, back/forward navigation, unknown project slugs, and legacy homepage anchors must reach the right content with correct scroll positioning. Owned by Tasks 2, 6, and 8.
2. Long personal/project names and absent screenshots must remain readable without overflow, broken images, or a fabricated product screenshot. Owned by Tasks 3, 6, and 8.
3. Keyboard and reduced-motion users must retain access to the menu, accordions, and all content, including after navigation while the menu is open. Owned by Tasks 2, 3, 4, and 8.
4. Mobile carousel selection must remain valid across resize, keyboard/touch input, and single/empty item lists. Owned by Tasks 4, 6, and 8.
5. Invalid contact input, network failure, and a local preview must never produce a false message-delivered state or discard the draft. Owned by Tasks 7 and 8.

## Current repository findings

- `/` is the only current route. `src/pages/Home.jsx` owns navigation, a nested scroll viewport, old side rails, all sections, and metadata.
- `src/App.css` is a large precompiled Tailwind stylesheet, while `src/styles/globals.css` contains Tailwind directives without a checked-in Tailwind build configuration. Do not add new utility classes assuming they will be generated.
- `package.json` has a Windows-incompatible build command, `CI=false react-scripts build`. Replace it with `react-scripts build`; set any environment variables through the execution environment, not POSIX syntax in package scripts.
- `src/App.test.js` still checks for the Create React App Learn React link. `src/setupTests.js` imports jest-dom, but @testing-library/react, @testing-library/jest-dom and @testing-library/user-event are not installed.
- The supplied three-page CV is newer than the site: TicketyBoo and MyUOJ are absent from its project gallery; the current Velxgen title includes a part-time label not present in the CV.
- Existing portraits and three relevant screenshots can be reused. The plan's new professional-product records cannot use invented screenshots, dates, or GitHub links.
- Planning created only the spec and this plan; no product code has been changed or dependencies installed.
- During planning the public resume PDF changed externally to match the supplied CV (116710 bytes; SHA-256 equality verified). Preserve this user/workspace change. The latest CV is therefore available at the existing resume path for the planned UI; no additional PDF-copy operation is needed.

## File and interface map

Paths below are relative to `E:/My Projects/my_portfolio`.

| Area | Files | Responsibility |
| --- | --- | --- |
| Content | `src/data/portfolio.js` | Profile, experience, seven projects, capability panels, education, seven professional-development entries, FAQs, project ordering. |
| Media | `src/data/media.js`, `src/assets/rexton/`, `docs/superpowers/references/rexton-assets.md` | Local asset registry, optimized assets, source/fidelity ledger. |
| Routing | `src/App.js`, `src/components/SiteLayout.jsx`, `src/components/RouteScroll.jsx` | Route tree, shared shell, native-scroll/hash behavior. |
| Shared chrome | `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/PageMeta.jsx`, `src/components/PageIntro.jsx` | Navigation and dialog, footer, metadata, inner-page heading layout. |
| Interaction UI | `src/components/ui/ArrowLink.jsx`, `Reveal.jsx`, `Accordion.jsx`, `Carousel.jsx` | Reusable link treatment, motion wrapper, keyboard-operable accordion and slider. |
| Home | `src/pages/Home.jsx`, `src/components/home/Hero.jsx`, `AboutIntro.jsx`, `ExpertiseSection.jsx`, `ProcessSection.jsx`, `EngineeringStrengths.jsx`, `CareerOverview.jsx`, `DevelopmentSection.jsx`, `ProjectCTA.jsx` | Reference-style homepage sections. |
| Career pages | `src/pages/AboutPage.jsx`, `ServicesPage.jsx`, `ExperiencePage.jsx`, `src/components/ExperienceTimeline.jsx` | Full CV-based biography, expertise, and employment history. |
| Projects | `src/pages/ProjectsPage.jsx`, `ProjectDetailPage.jsx`, `src/components/ProjectCard.jsx`, `ProjectShowcase.jsx` | Featured slider, gallery, six-project home showcase, shared case-study template. |
| Contact | `src/pages/ContactPage.jsx`, `src/components/ContactForm.jsx`, `src/lib/contact.js` | Actual delivery state and honest email-app fallback. |
| Styling | `src/styles/tokens.css`, `src/styles/rexton.css`, `src/styles/motion.css`, `src/index.css` | Design tokens, scoped layouts/components, reduced motion, small reset. |
| Hosting | `public/index.html`, `public/_redirects`, `public/sitemap.xml`, `public/robots.txt`, `netlify.toml` | Static metadata/form detection, SPA fallback, build and contact mode. |

Use JSX and JSDoc, matching the existing repository; do not add TypeScript tooling. Components may colocate CSS if it keeps files readable, but no old utility stylesheet should remain active in the rebuilt pages.

Core contracts (plain JavaScript records, not additional runtime validation libraries):

- `profile`: `{name, shortName, title, summary, email, location, githubUrl, linkedinUrl, canonicalBase, resumeUrl: string|null}`. Use the CV's actual LinkedIn hyperlink `https://www.linkedin.com/in/gobikatheesh-karunakaran/`; use `/GobikatheeshCV_FullStack.pdf` as the resume URL, preserving the existing public asset.
- `experiences`: ordered `{id, organization, role, period, contributions: string[], projectSlugs: string[]}` records. Order: ticketyboo, uoj, velxgen, velxgen-intern. Exact titles/dates are in the spec.
- `projects`: `{slug, title, category, role, organization: string|null, period, periodLabel, summary, technologies: string[], challenge, contributions: string[], implementation: string[], outcome, coverKey, galleryKeys: string[], links: {label, href}[]}`. Professional work uses periodLabel `Role period`; remaining projects use `Project period`.
- `homeProjectSlugs`: ticketyboo, myuoj, velx-pos, gynecology-ward-management, appointment-booking, complaint-management. `featuredProjectSlugs`: first three. `projects` includes personal-portfolio as the seventh entry.
- `getProjectBySlug(slug: string): Project|undefined`; no guessed or fuzzy slug fallback.
- `capabilities`: six `{id, title, summary, tags: string[], illustrationKey}` records. `education`: separate studyPeriod and graduation fields. `professionalDevelopment`: seven `{id, title, providers: string[], year}` records. `faqs`: `{id, question, answer}` records backed by the scope in the spec.
- `media`: dictionary of `{src: string|null, alt, width, height, kind: 'image'|'artwork'|'video', poster?: string}`. Null image sources trigger original abstract artwork, never a broken img element. Keep source/licensing notes in the reference ledger, not the public UI.

## Task 1: Establish the CV-backed content and asset inventory

**Files:** Create `src/data/portfolio.js`, `src/data/media.js`, `docs/superpowers/references/rexton-assets.md`; modify `package.json`, `package-lock.json`; test `src/data/portfolio.test.js`.

**Interfaces:** Produces all content exports and `getProjectBySlug` defined above. Later components consume these exports rather than maintaining their own employment/project copy.

- [ ] Add development-only testing dependencies compatible with React 18 and the existing Jest runner: `npm install --save-dev @testing-library/react@16 @testing-library/dom@10 @testing-library/jest-dom@6 @testing-library/user-event@14`. Preserve installed runtime versions. Fix the build script to `react-scripts build` in this task so subsequent deliverables can be built on Windows.
- [ ] Write content-integrity tests before the module: every project slug is unique; all home/featured slugs resolve; all experience projectSlugs resolve; all links use http(s); `getProjectBySlug('missing-project')` returns undefined. Do not write snapshot tests mirroring paragraphs of static copy.
- [ ] Run `npm test -- --watchAll=false --runInBand src/data/portfolio.test.js`; expect failure because the module does not yet exist.
- [ ] Implement the content exports using the spec's complete inventory. Translate CV bullet points into concise case-study prose without adding claims. Keep MyUOJ and VELX-POS dates explicitly tied to roles and Complaint Management explicitly frontend contribution. Preserve the source-backed GitHub targets for the healthcare and appointment projects; do not invent repositories for professional products.
- [ ] Create media records for existing portrait/screenshot files. Record the four missing screenshot sets, optional cutout/video, exact-font verification, and already updated public CV path in the asset ledger. Do not copy the source CV into public assets.
- [ ] Review the rendered CV against all four role titles/periods, seven projects, study period vs graduation, and seven professional-development entries. Record that content review in the ledger; these are factual review checks, not an excuse to infer missing data.
- [ ] Re-run the content tests; expect PASS. Review `git diff -- package.json` to ensure only the build script and development dependencies changed. Commit this deliverable when executing if repository permissions allow normal commits.

## Task 2: Build shared routing and accessible navigation

**Files:** Modify `src/App.js`, `Navbar.jsx`, `Footer.jsx`, `src/App.test.js`; create `SiteLayout.jsx`, `RouteScroll.jsx`, `PageIntro.jsx`, all six named inner-page files from the map, `src/pages/NotFoundPage.jsx`, `src/components/Navbar.test.jsx`, `src/components/RouteScroll.test.jsx`.

**Interfaces:** `AppRoutes(): ReactElement` exports the route tree without a router for MemoryRouter tests; default `App()` owns BrowserRouter and wraps AppRoutes in MotionConfig reducedMotion="user". `SiteLayout()` owns shared header/footer and `<Outlet/>` inside `<main id="main-content">`. Page modules default-export their page component. `PageIntro({title, description})` renders the inner-page heading treatment. `RouteScroll()` consumes router location and performs native/hash scrolling.

- [ ] Replace the scaffold Learn React test with route smoke tests using MemoryRouter/AppRoutes: supported routes render their own h1; the seven valid project slugs reach detail pages; `/project/unknown` and unknown routes render useful Not Found content. Detail pages may initially render the content title and overview, to be completed in Task 6.
- [ ] Add Navbar tests for opening with keyboard, moving focus into the menu, Escape closing and restoring focus, Tab wrapping in the dialog, and navigation closing it. Add RouteScroll tests asserting hash destinations call scrollIntoView after route change and no-hash navigation resets the document position. Use mocked scroll APIs in jsdom.
- [ ] Run `npm test -- --watchAll=false --runInBand src/App.test.js src/components/Navbar.test.jsx src/components/RouteScroll.test.jsx`; expect failure against the old single-route implementation.
- [ ] Implement the route tree from the spec, shared skip link, primary navigation and full-screen menu. Use focus trapping and cleanup without a new runtime dependency. Lock body scrolling only while the overlay is open, then restore the prior inline style. Remove old sidebar imports from the active tree. Preserve the legacy homepage IDs/hash links.
- [ ] Provide distinct inner-page content headings from the content module, including safe unknown-slug handling. Rework Home into a normal document-flow container; subsequent tasks fill its sections. Render one h1 per page.
- [ ] Re-run the three suites; expect PASS. In the browser check menu focus and Back/Forward navigation once; jsdom checks do not establish actual scrolling behavior. Commit the routing deliverable.

## Task 3: Match typography, shared controls, and the portrait hero

**Files:** Create `src/styles/tokens.css`, `rexton.css`, `motion.css`, `src/components/ui/ArrowLink.jsx`, `Reveal.jsx`, `src/components/home/Hero.jsx`; modify `src/index.css`, `src/App.js`, `src/pages/Home.jsx`, media registry/asset ledger; create optimized assets under `src/assets/rexton/`.

**Interfaces:** `ArrowLink({to?, href?, children, className?})` uses a router Link for internal destinations or anchor for external destinations. `Reveal({children, className?, delay?})` respects user reduced-motion settings. `Hero()` consumes profile and media. Root CSS classes are prefixed `rx-`.

- [ ] Revisit Rexton at 1440x1000 and 390x844 using the browser. Record actual rendered display/body fonts, light-panel background, radii, section/container widths, heading scale, hero positions and transition timings in the ledger. Initial known values are in the spec. Verify usable font sources before downloading; do not silently substitute a different font for an exact-match claim.
- [ ] Define tokens for measured colors, spacing, fonts and radii. Set the known colors exactly: #01091A background, #EE0621 accent, #1A1D24 nav, #FAF7F7 heading text. Retire imports of `App.css` and `styles/globals.css` only after no active rebuilt component depends on them; do not delete historical files unnecessarily.
- [ ] Visually inspect the three existing portraits, choose the best genuine crop, and optimize a copy rather than overwriting originals. Build the red glow/arc in CSS/SVG behind the portrait. Implement the hero with full-viewport composition, the GOBIKATHEESH wordmark, role label and View projects link.
- [ ] Implement shared arrow controls and Reveal, MotionConfig reduced-motion handling, and visible keyboard focus. Use transform/opacity motion and avoid hiding essential content indefinitely. Provide static image/video-poster states when motion is reduced.
- [ ] Browser verification: compare hero and shared header to the reference at 1440x1000 and 390x844, then check 768 and 1024 widths. Confirm the name, CTA and portrait do not clip; record any portrait/font differences. Check reduced-motion rendering, disabled media loading, and 200% text zoom. Fix layout problems rather than writing CSS snapshot tests.
- [ ] Run `npm run build`; expect a successful production build on Windows. Commit the visual foundation with its asset ledger.

## Task 4: Complete the homepage and Expertise page interactions

**Files:** Create `src/components/ui/Accordion.jsx`, `Carousel.jsx`, remaining home components listed in the map, `src/components/ui/Accordion.test.jsx`, `Carousel.test.jsx`; modify `Home.jsx`, `ServicesPage.jsx`, `src/styles/rexton.css`, `motion.css`.

**Interfaces:** `Accordion({items, idPrefix})` consumes `{id,title,content}` and keeps at most one panel expanded per instance, initially none. `Carousel({items, renderItem, label, className?})` starts at index zero, provides labelled previous/next/dot controls, wraps at bounds, resets when items change, hides for zero items and suppresses unnecessary controls for one. `ExpertiseSection()` consumes capabilities; `CareerOverview()` consumes the three current roles; `DevelopmentSection()` consumes professionalDevelopment; `ProjectCTA()` links to Contact. `ProjectShowcase({slugs})` is supplied in Task 6.

- [ ] Write Accordion tests: Enter/Space toggles the correct panel, aria-expanded tracks state, opening another panel closes the first, and collapsed controls remain reachable. Write Carousel tests: next/previous wrap, dots select, arrow keys/touch navigation work, one/zero item lists are safe, and replacing a list with fewer items cannot leave a blank selected slide.
- [ ] Run `npm test -- --watchAll=false --runInBand src/components/ui/Accordion.test.jsx src/components/ui/Carousel.test.jsx`; expect failure before implementation.
- [ ] Implement both interaction components with stable IDs and real buttons. Use an aria-live status and keep interactive elements of inactive slides out of keyboard navigation. Do not require autoplay. Gate desktop parallax/tilt separately from small-screen static slider layouts so resizing cannot hide content.
- [ ] Build Home in the spec's eleven-section order. Fill the collage, capability accordion, process/media region, strengths cards, FAQ, experience overview, development cards and final project CTA. Insert the project showcase component after Task 6; do not fill its slot with unrelated old projects.
- [ ] Implement `/services` with all six expertise panels, alternating image/text treatments and tags from the content module. Use original abstract illustrations for categories instead of copied studio imagery.
- [ ] Tune the process media scaling, image offsets and reveals to the reference. A static image must occupy the demo region if no genuine video is available. The page must remain readable with reduced motion.
- [ ] Re-run the interaction suites; expect PASS. Browser-check accordion reflow, a complete top-to-bottom scroll, touch slider input, keyboard controls, and resizing desktop to mobile while a noninitial slide is selected. Commit the sections/interactions deliverable.

## Task 5: Present the full experience, education, and development history

**Files:** Modify `src/pages/AboutPage.jsx`, `ExperiencePage.jsx`; create `src/components/ExperienceTimeline.jsx`, `src/pages/CareerPages.test.jsx`; update `src/styles/rexton.css`.

**Interfaces:** `ExperienceTimeline({items = experiences})` renders separate semantic role entries, preserving the exact role/period fields, with linked projects via `/project/:slug`. AboutPage consumes education and professionalDevelopment directly; no repeated local copies of the CV.

- [ ] Add tests for the career navigation path: from the TicketyBoo/UOJ/Velxgen overview links reach the matching project page; both Velxgen role entries remain independently accessible; education exposes study period and graduation as separate labels. These tests exercise navigation/semantics rather than duplicating every CV bullet point.
- [ ] Run `npm test -- --watchAll=false --runInBand src/pages/CareerPages.test.jsx`; expect failure before implementing the linked timeline.
- [ ] Build the About biography/collage, reference-style stepped cards and development region. Use the CV's seven development entries accurately, without implying the listed providers employed the user. Do not add AI services beyond stated exposure.
- [ ] Build the Experience page with four role entries in the agreed order and a visual connection between the two Velxgen positions. Keep concurrent positions explicit. Replace the old source's part-time phrasing in active content. Link professional products to their case studies.
- [ ] Review the four roles, three current-position periods, internship period, graduation labels, and all development names against the CV. Verify no testimonial, fabricated employer, or numerical outcome was introduced while filling reference cards.
- [ ] Re-run the career suite; expect PASS. Inspect the full timeline at 390 and 1440 widths for wrapping and reading order, then commit.

## Task 6: Build the project gallery and seven case studies

**Files:** Create `src/components/ProjectCard.jsx`, `ProjectShowcase.jsx`, `src/pages/ProjectPages.test.jsx`; modify `ProjectsPage.jsx`, `ProjectDetailPage.jsx`, `Home.jsx`, media registry and `src/styles/rexton.css`.

**Interfaces:** `ProjectCard({project})` renders a valid `/project/${project.slug}` link and image or abstract artwork. `ProjectShowcase({slugs})` resolves content in order and uses staggered desktop columns/mobile Carousel. `ProjectDetailPage()` resolves useParams().slug with getProjectBySlug; missing records render the shared Not Found page.

- [ ] Add tests: opening a gallery card selects the correct detail record; missing project slugs render Not Found; absent cover/gallery entries render an accessible artwork alternative without `img src=""`; empty links produce no fake View live/GitHub buttons. Include the long Gynecology title in the route/card test. Reuse Carousel's single/empty/resize coverage; do not duplicate it.
- [ ] Run `npm test -- --watchAll=false --runInBand src/pages/ProjectPages.test.jsx`; expect failure before the complete gallery/template implementation.
- [ ] Implement `/project` with the three-product featured slider and all seven cards. Home shows six projects in its explicit ordering. Do not promote old Movie Explorer/chat/IoT entries into these records.
- [ ] Implement the reusable detail template with image hero, overview/metadata sidebar, contribution narrative, technology tags, architecture/implementation notes, galleries where available, and closing CTA. Use Role period labels for professional work; do not guess employer product URLs or public repos. Complaint Management must identify frontend contribution.
- [ ] Integrate existing healthcare/appointment/portfolio screenshots and the best available genuine professional-product assets. TicketyBoo's public landing page can be captured after verifying the CV-supplied URL; for private products use only supplied exports. Keep all unreplaced abstract-artwork fallbacks documented in the asset ledger.
- [ ] Re-run project and route tests; expect PASS. Browser-check all seven details, two long-title layouts, desktop columns/mobile slider and missing-media fallback at 390/768/1024/1440 widths. Commit the project deliverable.

## Task 7: Implement contact delivery, metadata, and Netlify support

**Files:** Create `src/components/ContactForm.jsx`, `src/lib/contact.js`, `src/components/PageMeta.jsx`, `src/components/ContactForm.test.jsx`, `src/lib/contact.test.js`, `public/_redirects`, `public/sitemap.xml`, `netlify.toml`; modify `ContactPage.jsx`, `public/index.html`, `public/robots.txt`, `SiteLayout.jsx` and relevant page metadata calls.

**Interfaces:** `validateContact(values): {name?: string,email?: string,message?: string}` requires trimmed nonempty name/message and a valid email. `submitContact(values, fetchImpl = fetch): Promise<void>` URL-encodes form-name=contact, name, email, message and bot-field; POSTs `/`; rejects on network or non-2xx responses. `createMailto(values): string` encodes subject/body to profile.email. `ContactForm({mode = process.env.REACT_APP_CONTACT_MODE || 'mailto'})` renders either real submission or an explicitly labelled email-app action. `PageMeta({title,description,path,image?})` uses profile.canonicalBase and react-helmet.

- [ ] Write contact tests before implementation: whitespace-only fields and malformed email cannot send; pending disables duplicate submission; rejected and non-2xx requests show an error and preserve values; success is shown only after a successful mocked response; local mailto mode shows Open email app, encodes special characters, and never claims delivery. Assert outgoing form-name, honeypot and URL-encoded body in the helper tests.
- [ ] Run `npm test -- --watchAll=false --runInBand src/components/ContactForm.test.jsx src/lib/contact.test.js`; expect failure before the form/helper implementation.
- [ ] Implement the form and states, reference-style labels/surfaces, field errors and a working email fallback. Use real profile links from the CV; no fake address, office hours, or guaranteed response time.
- [ ] Add the static hidden Netlify detection form outside the React root in public/index.html. Match all field/form names exactly, including bot-field. Configure netlify.toml with build.command=`npm run build`, build.publish=`build`, and build.environment.REACT_APP_CONTACT_MODE=`netlify`. Leave local execution on the mailto default. No API credentials are required.
- [ ] Add SPA fallback `/* /index.html 200` in public/_redirects and static metadata/sitemap using the existing portfolio domain. Include all seven known case-study URLs. Add per-route title/description/canonical data without claiming CSR metadata guarantees social-crawler previews. Link the resume CTA to the preserved existing public PDF path; verify it opens the updated document.
- [ ] Re-run contact tests; expect PASS. Run `npm run build`; inspect the generated static form, copied redirects, and sitemap. Verify local mailto behavior. Deployed Netlify form detection/delivery is recorded as a later deployment check, not claimed as proven locally. Commit the contact/hosting deliverable.

## Task 8: Verify reference fidelity and prepare the local preview handoff

**Files:** Update `docs/superpowers/references/rexton-assets.md`; create `docs/superpowers/references/rexton-verification.md`; amend only product files whose checks expose a real problem. Store browser screenshots under `output/playwright/` if using the CLI/browser artifact workflow.

**Interfaces:** Consumes all completed routes, content, media and interaction contracts. Produces a local preview, factual verification record, and explicit remaining asset/hosting limitations.

- [ ] Run `npm test -- --watchAll=false --runInBand` and `npm run build`; require PASS and successful build before claiming completion. Resolve failures at their causes. Do not change tests simply to accept broken behavior.
- [ ] Start with `npm start` and verify all routes in a real browser. Reload `/project/ticketyboo`, navigate Back/Forward, follow legacy home anchors, and open an unknown route/slug. Verify actual deployed deep-refresh behavior later on Netlify; the development server alone does not prove hosting rewrites.
- [ ] Compare reference and implementation at matched 1440x1000 and 390x844 viewports, then check 768 and 1024px widths. Evaluate header/hero, typography, dark/light section cadence, project spacing, process media, career/development cards, inner pages and footer. Record intentional content differences and unresolved imagery rather than reporting a pixel-identical clone.
- [ ] Check the five Review Focus conditions in-browser: long/full names and 200% text zoom; absent/failed images; menu focus/Escape and route cleanup; reduced motion; slider selection after resize/touch; invalid input and failed contact response retaining the draft. Confirm no horizontal overflow and no inaccessible hidden slides.
- [ ] Inspect runtime console/network failures. Ensure the hero image has dimensions and suitable priority, below-fold images lazy-load, fonts do not block content indefinitely, video has a poster, and scroll effects avoid React state updates per frame. Check narrow-screen and slow-network usability; record measured performance rather than inventing a score.
- [ ] Finish a content audit against all three CV pages: role wording/dates, professional vs personal ownership, seven project records, graduation labels, professional development and valid outbound targets. Confirm no referee details, studio claims, old part-time labels, fake ratings or fabricated screenshots appear in web copy.
- [ ] Deliver the local preview and concise change/validation report. List missing genuine assets separately from code failures. Stop before publication; if the user later authorizes deployment, verify Netlify form detection, deep links, resume download, and an authorized test submission there.

## Execution and handoff notes

Recommended execution is inline/native in the existing project: typography, imagery and scroll composition benefit from one continuous browser comparison loop. A subagent workflow is optional if the user prefers separate implementers/reviewers; no parallel implementation has been started.

The next product action after the user accepts this plan is Task 1, followed by the shared shell and hero. No dependency installation, asset publication, application rewrite, build success claim, or deployment has occurred during this planning turn.
