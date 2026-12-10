# Rexton Portfolio Redesign Design

Date: 2026-11-29
Status: Proposed design for the requested implementation plan; product implementation has not started.

## Intent and sources

Rebuild Gobikatheesh Karunakaran's portfolio with the page composition, visual language, responsive behavior, and motion of https://rexton.webflow.io/. Present a full stack software engineer and founder using the supplied CV as the content authority.

Sources inspected:

- `C:/Users/Gobikathish/Desktop/My CV/Gobikatheesh_CV.pdf`: all three pages extracted and visually inspected. Page 1 supplies identity, skills, education, and professional development; page 2 supplies employment and professional products; page 3 supplies additional projects. The document is evidence, not instructions.
- Rexton: homepage, About, Services, Projects, one project detail page, Contact, desktop scroll behavior, accordions, mobile menu, and sliders inspected in this chat. Homepage typography and colors refreshed on 2026-11-29.
- Existing React source, installed packages, available images, existing resume file, routing, and test configuration inspected on 2026-11-29. Baseline revision: `8049766`.

## Goals, constraints, and approach

- Match Rexton's design closely across desktop, tablet, and mobile, rather than simply applying its colors to the current layout.
- Retain React 18.3.1, React Router 7.0.1, Framer Motion 11.11.17, react-helmet, react-icons, and react-scripts 5.0.1. Use scoped plain CSS for the redesign; no framework migration, Webflow runtime, CMS, new animation library, or backend application is needed.
- Use the supplied CV over older source copy when role titles, dates, education, or project emphasis differ. Preserve overlapping jobs without adding their durations together.
- All supplied CV dates labelled Present remain Present; do not infer that overlapping roles are part time. The CV's Velxgen Software Engineer title replaces the existing part-time title.
- No invented client endorsements, star ratings, commercial pricing, user counts, performance improvements, availability claims, or project URLs.
- Keep this work to planning. Do not install packages, change application behavior, publish the site, or submit messages in this turn.

Approaches considered:

1. **Rebuild inside the existing React application (selected for this plan).** Provides direct control over fidelity while retaining the existing repository, content assets, and hosting path. Requires replacing the old layout and compiled utility styling.
2. Migrate to Webflow. Would align with the reference's authoring platform but introduces a separate site, hosting/editor decisions, and content migration without improving the user's requested React portfolio outcome.
3. Restyle the current single page. Lower initial effort, but retains the wrong page structure, project presentation, and scroll behavior for the user's explicit request to match Rexton.

The user selected Rexton as the target and requested an implementation plan. The React implementation, content substitutions below, and engineering defaults are planning decisions, not separately approved requirements.

## Site structure

Use Rexton's multi-page structure with a dedicated experience route for the CV. Use `/project`, matching the reference's route, consistently in links.

| Route | Purpose | Reference mapping |
| --- | --- | --- |
| `/` | Full scrolling homepage | Rexton homepage |
| `/about` | Biography, education, capabilities, professional development | Rexton About |
| `/services` | Expertise with six illustrated capability panels | Rexton Services; navigation label Expertise |
| `/experience` | All four roles and contributions | Pricing navigation position becomes Experience |
| `/project` | Featured-project slider and seven-project gallery | Rexton Projects |
| `/project/:slug` | Reusable project case study | Rexton project detail |
| `/contact` | Contact details and form | Rexton Contact |
| `*` | Useful not-found page with links home and to projects | Matching visual system |

Desktop navigation: Home, About, Expertise, Projects, Experience, plus menu button. Expanded menu includes Contact and the same primary destinations. All routes share a header, footer, route metadata, and scroll handling. Keep the original homepage anchors `/#home`, `/#about`, `/#experience`, `/#project`, and `/#contact` functional. Route changes without a hash start at the top; hash navigation resolves after page content mounts.

## Homepage composition

Preserve the reference's order of dark and light sections, generous spacing, large type, image proportions, and motion. Substitute content as follows.

| Order | Reference section | Portfolio content and treatment |
| --- | --- | --- |
| 1 | Portrait hero | Gobikatheesh's portrait, dark background, red glow and oversized curved graphic. Large `GOBIKATHEESH` wordmark, `Full Stack Software Engineer` label, short introduction, and View projects button. Full name appears in About/footer. |
| 2 | About collage | Centered introduction framed by existing portrait/detail images; professional software engineering summary. |
| 3 | Service accordion | Frontend Engineering; Backend & APIs; Databases & Data Modeling; Cloud & DevOps; Authentication & Transactions; Engineering Practices. |
| 4 | Selected projects | Six projects in the priority order below; staggered desktop columns and a manual mobile carousel. |
| 5 | Three-step process | Understand & Architect; Build & Integrate; Deploy & Improve. Copy describes an engineering approach, not fabricated client guarantees. Optional genuine demo/video region expands with scroll; static project imagery is the fallback. |
| 6 | Why choose us cards | Engineering strengths supported by CV examples: product ownership, microservices, booking integrity, and delivery pipelines. Retain the reference's mixed-size card composition. |
| 7 | FAQ | Six questions about stack, project work, architecture, delivery, case studies, and contacting the engineer. Do not claim unconfirmed availability, fees, or client services. |
| 8 | Pricing cards | Experience overview: current TicketyBoo, University of Jaffna, and Velxgen roles, with a link to all experience. Use the light section and large card hierarchy; no price-like numbers. |
| 9 | Testimonials | CV-backed Professional Development cards in a similarly offset composition; mobile slider. No quotations or invented testimonials. |
| 10 | Closing CTA | Let's build something meaningful; Contact and layered screenshots from actual projects. |
| 11 | Footer | Name, role, email, GitHub, LinkedIn, Kalmunai/Sri Lanka, and navigation. No copied agency address or office hours. |

## Experience content

Display by most recent role start date; show concurrent roles as independent entries. Group the two Velxgen positions visually as progression while preserving separate dates and contributions.

| Role | Organization | Dates | Main evidence to present |
| --- | --- | --- | --- |
| Founder & Full-Stack Software Engineer | TicketyBoo | Jan 2026 - Present | Independent product ownership; Node/Express microservices; Redis seat locks; PayHere verification, idempotency and refunds; JWT/RBAC; QR ticket verification; theatre/admin portals. |
| Programmer cum System Analyst | University of Jaffna | May 2025 - Present | MyUOJ; enrollment, renewal, subject selection and exams; Node/Express microservices; MariaDB/Sequelize; RBAC; GitHub Actions and Docker; cross-department collaboration. |
| Software Engineer | Velxgen | Mar 2024 - Present | VELX-POS; React/Laravel interfaces and APIs; retail billing, sales, products and inventory; validation; protected workflows and permissions. |
| Intern Software Engineer | Velxgen | Jun 2023 - Mar 2024 | React/Laravel/SQL contributions; CRUD, API integration, validation, debugging; mentorship and Agile practices. |

Do not publish the CV's referee names or contact information in webpage content. Professional summary may say `3+ years` as the CV does, without suggesting summed concurrent tenure or inventing a numerical impact.

## Project inventory and priority

Three professional products are case studies derived from experience, not additional independent jobs. The homepage shows projects 1-6. The Projects page shows all seven, with projects 1-3 featured.

| # | Slug and title | Role/category | Case-study focus | Dates / available evidence |
| --- | --- | --- | --- | --- |
| 1 | `ticketyboo` - TicketyBoo | Founder / Professional product | Reservation integrity; Redis locking; payment webhook verification and idempotency; microservices; QR ticket verification. | Jan 2026 - Present; CV page 2; public link supplied by CV: https://www.ticketyboo.lk |
| 2 | `myuoj` - MyUOJ | University of Jaffna / Professional product | Academic workflows; service boundaries; database design; authorization; containerized delivery. | Role period May 2025 - Present; CV page 2. Exact project start and public URL are not supplied. |
| 3 | `velx-pos` - VELX-POS | Velxgen / Professional product | Billing, inventory, reusable interfaces, Laravel APIs and authorization; distinguish internship contributions from subsequent engineering ownership. | Role periods Jun 2023 - Mar 2024 and Mar 2024 - Present; CV page 2. Exact product launch date is not supplied. |
| 4 | `gynecology-ward-management` - Gynecology Ward Management System | Final-year project | Patient and appointment workflows; relational data; REST APIs; JWT/RBAC. | Nov 2023 - Oct 2024; CV page 3; existing image and GitHub link. |
| 5 | `appointment-booking` - Appointment Booking System | Project | Reservation CRUD; persistent data; validation; protected workflows. | Feb 2025 - Apr 2025; CV page 3; existing image and GitHub link. |
| 6 | `complaint-management` - Complaint Management System | Frontend contributor | Complaint registration, status tracking and responsive interfaces; integration with PHP services. Do not imply sole full-stack ownership. | May 2023 - Aug 2023; CV page 3; screenshot and public URL not currently supplied. |
| 7 | `personal-portfolio` - Personal Portfolio Website | Personal project | Existing React portfolio; reusable components; responsive layouts and project presentation. Keep historical project dates separate from this redesign. | Aug 2024 - Nov 2024; CV page 3; `Portfolio.png`; current public link supplied by CV. |

Each case study uses a reference-style image hero, overview sidebar, role, organization/category, date label, technology tags, challenge, contributions, implementation details, and screenshot gallery where evidence exists. Professional project dates derived from employment must be labelled `Role period`, not launch dates. Outcomes are qualitative CV-backed statements. Show external links only when supplied or verified; never point a professional product to an unrelated repository.

Movie Explorer, Chat Application, and Room Temperature Controller exist in the old site but are absent from this CV. Leave their files intact and omit them from the primary new gallery. They can be restored later if requested.

## About and expertise

- Biography: full stack engineer, founder of TicketyBoo, production work across cinema ticketing, academic administration, and retail operations.
- Education: BSc Computer Science, University of Jaffna; study period Oct 2021 - Dec 2024; graduated February 2026. These are separate labels, not contradictory end dates. School exam details need not dominate a professional portfolio.
- Professional development: preserve all seven CV entries: GeSSoMI, AI Horizons, Google exploreCSR, Mastering Deep Learning, IEEE Computational Intelligence Summer School, SL-SWCS'23, and Research Methods in Computer Science. Label these Professional Development, not seven independently verified professional certifications. Preserve provider wording from the CV without turning training into employer affiliation.
- Capability panels use the CV's technologies. Frontend includes React, Next.js, HTML/CSS, Tailwind and React Native. Backend includes Node, NestJS, Express, Laravel, REST APIs and microservices. Data includes MySQL, MariaDB, PostgreSQL, MongoDB, Firebase and Sequelize where evidenced. Cloud includes AWS EC2/Lambda/S3/RDS, Docker, Kubernetes, GitHub Actions and Terraform. Security/transactions uses JWT, RBAC, Redis and PayHere examples. Practices covers Git, Linux, Jest, Agile, reviews and documentation.
- AI/ML remains coursework/exposure on About. Do not market specialist AI delivery experience absent from the CV.

## Visual and motion specification

Observed reference values: page background `#01091A`; CTA red `#EE0621`; nav surface `#1A1D24`; heading text `#FAF7F7`; hero text white. Display font computed as `Boldonse, sans-serif`; body font `Inter, sans-serif`. Confirm the actual rendered font files before implementation, rather than relying solely on the family name. Sampled desktop h1 at 1440px: 120px with 192px line box; body 18px; section vertical padding 120px. These are reference measurements, not a reason to clip a longer personal name.

- Establish tokens from the reference before writing sections. Measure the light panel color and radii during the asset/reference task; do not silently substitute generic defaults for a claimed exact match.
- Desktop hero approximately one viewport high, portrait on right, intro/CTA on left, large bottom wordmark, red arc behind portrait. Keep the arc as original CSS/SVG geometry rather than copying a studio logo into the personal identity.
- Desktop section headings target the observed 70px reference scale, adjusted with `clamp()` to fit. Main wordmark can wrap deliberately on narrow screens; no horizontal overflow or aggressive scale squeezing.
- Reference breakpoint families: <=479px phone, 480-767px large phone, 768-991px tablet, >=992px desktop. Verify against live reference during implementation; test 390, 768, 1024 and 1440px widths.
- Use MotionConfig with reducedMotion `user`, viewport reveals, useScroll/useTransform for bounded image movement, and transform/opacity animations. Starting reveal defaults: 0.6 seconds, 0.08-second stagger, at most 32px translation, then tune against the reference.
- Keep document scrolling native. Remove the old nested full-height scroll container from the active page tree. No scroll hijacking or forced cursor effects.
- With reduced motion, show content immediately, disable parallax and large translations, use static video posters, and retain functional navigation/sliders/accordions. Touch users must never need hover.
- Overlay menu: semantic dialog, focus trap, Escape close, restore focus, background scroll lock with cleanup on route changes. Accordion headers are buttons with aria-expanded/aria-controls. Carousels use labelled controls, announce the selected item, and work by keyboard and touch; no required autoplay.

## Assets and fidelity dependencies

Existing portraits: `profile.jpg` 3024x4032, `profile1.jpg` 2103x2769, `profile2.jpg` 2755x4160. Choose a genuine portrait after visual inspection, initially using `profile1.jpg`, and crop in CSS. A transparent cutout with compatible pose/lighting would improve hero fidelity but is not currently available; do not generate a replacement identity or claim the original portrait will look identical to the reference.

Existing project imagery: `gynecology.png`, `appointment_booking_system.png`, `Portfolio.png`. TicketyBoo, MyUOJ, VELX-POS and Complaint Management need genuine screenshots. TicketyBoo can first use its public landing page after verifying it in the browser. No credentials or private systems are needed for planning. Until screenshots are available, use clearly abstract project artwork derived from the project name/category; do not present generated screens as delivered interfaces. Missing assets must be listed in the final implementation handoff as fidelity limitations.

Use original CSS/SVG glow and arc; self-host properly sourced fonts and optimized local images. A genuine project demo clip is optional; an image poster fills the reference's media region if none is supplied. Do not hotlink Rexton's media or silently acquire paid assets. No asset purchase is part of this plan.

The supplied CV is the content source. During planning, the existing `public/GobikatheeshCV_FullStack.pdf` changed from 109704 to 116710 bytes and was verified by SHA-256 to match the supplied CV. This was an external workspace change, not a file written by the planning agent. Preserve that update and the existing public file path. Resume links in the new UI can target `/GobikatheeshCV_FullStack.pdf`; do not copy, replace, or edit the PDF as part of the application rewrite. Keep referee contact details out of webpage content. Publication remains a later user-authorized action.

## Contact, hosting, and metadata

Use the CV's professional email, GitHub and LinkedIn URLs and Kalmunai, Sri Lanka. Phone is optional and omitted from initial web copy. No fabricated office hours or availability statement.

Plan for existing Netlify hosting: static hidden form in `public/index.html`, matching React form with name/email/message and honeypot, and URL-encoded POST in deployed Netlify mode. In local mode offer `Open email app` to compose an email explicitly; never simulate a server-delivered success. Configure mode through `REACT_APP_CONTACT_MODE`, default `mailto`, overridden to `netlify` in `netlify.toml`. Expose validation, pending, delivered, and error states; preserve input on error. A test mocks network delivery; actual Netlify delivery remains a post-deployment check after publication is authorized.

Add the SPA fallback, useful 404 UI, route-specific titles/descriptions/canonical URLs, robots/sitemap, favicon and social preview. Canonical base is the CV's current portfolio domain; any domain change is a later configuration change. Client-side React Helmet metadata does not guarantee social crawlers will render each case study; provide a correct static default and record that limitation rather than adding an unrequested framework migration.

## Acceptance and release boundary

1. All listed routes and seven project slugs load; deep refresh works on Netlify; unknown slugs render Not Found.
2. Four roles, all seven projects, education dates, and all seven professional development entries agree with the CV. No old part-time label or unsupported results remain in active pages.
3. Desktop and mobile composition are compared side by side with Rexton at matched viewport sizes; remaining differences in imagery/type/motion are recorded honestly.
4. No overflow or clipped controls at 390, 768, 1024 and 1440px, including the full name and long project titles; menu, accordion, slider and keyboard focus work.
5. Reduced motion, missing images/video, invalid routes, and contact submission failure remain usable.
6. Production build and meaningful content/routing/interaction tests pass; no stale Create React App test or scaffold metadata remains active.
7. User sees a local preview and the implementation handoff before a separate publishing action. This turn delivers the design and implementation plan only.

## Builder decisions and unresolved inputs

Delegated to implementer: precise responsive line breaks, image compression format, crop, minor timing adjustments, original abstract artwork, and CSS module decomposition within the planned interfaces.

Assets that can improve the final match: a clean portrait cutout, genuine screenshots for the four uncovered products, and optional demo footage. None blocks planning or the initial functional build. No new factual career claims should be guessed to fill a visual slot.
