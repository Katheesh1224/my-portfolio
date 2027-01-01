# Portfolio motion audit

| Rank | Severity | Category | Location | Finding and recommended fix | Status |
| --- | --- | --- | --- | --- | --- |
| [001 — Show focused links immediately](001-visible-keyboard-focus.md) | HIGH | Keyboard access | `src/components/ui/Reveal.jsx:4`, `src/index.css:8`, `src/components/RouteScroll.jsx:13` | Tab reached transparent links during smooth scrolling. Finish focused reveals and make anchor travel immediate. | DONE |
| [002 — Remove repeated carousel entrances](002-instant-carousel-navigation.md) | HIGH | Frequency and interruption | `src/components/ui/Carousel.jsx:16`, `src/styles/sections.css:1` | Every selection initially rendered at opacity 0 with a 400ms entrance. Remove the shared animation and keyframes. | DONE |
| [003 — Stabilize mobile carousel controls](003-stable-mobile-carousel-controls.md) | HIGH | Layout stability | `src/components/ui/Carousel.jsx:19`, `src/components/home/DevelopmentSection.jsx:10`, `src/components/ProjectShowcase.jsx:17` | Next shifted 33.75px and a second tap missed. Reserve the tallest item’s natural height at each width. | DONE |
| [004 — Keep accordion headings visible](004-keep-accordion-trigger-visible.md) | MEDIUM | Physical continuity | `src/components/ui/Accordion.jsx:8` | Closing a 452px upper panel pushed the new trigger above the viewport. Correct only clipped switches. | DONE |
| [005 — Scope hover movement](005-pointer-and-motion-preferences.md) | MEDIUM | Accessibility and timing | `src/styles/projects.css:1`, `src/styles/rexton.css:1` | A 650ms zoom outlasts a quick scan. Limit motion to hover-capable fine pointers that allow it, use 200ms and keep keyboard feedback instant. | DONE |
| [006 — Reserve error space](006-stable-contact-validation.md) | MEDIUM | Layout stability | `src/components/ContactForm.jsx:29`, `src/styles/contact.css:1` | Three validation lines shift the button 92.4px inside the form. Reserve a line per field and retain accessible inline errors. | DONE |

**Missed opportunities** — No additive animation is worth prioritizing before launch. Keep the prompt menu and accordion response, direct feedback and one-time marketing entrances.

## Verification after implementation

Implemented 001 through 006 in order on NEW-UI against a5f6f04. Full suite passed (52 tests, 11 suites). Production build and git diff --check passed. Independent code review found no regressions. The audit below describes the original behavior.

| Plan | Browser result |
| --- | --- |
| 001 | Both focused gallery wrappers had opacity 1 and transform none immediately. Back to top focused main at the 30px offset. |
| 002 | Right, Right, Left displayed MyUOJ, VELX-POS and MyUOJ at full opacity without animation. |
| 003 | All ten cards had stable control offsets within each mobile carousel at 320, 390 and 750px. Repeated taps reached slide four. The browser rendered the desktop grid at its 767px setting. |
| 004 | Switching to Backend kept its focused trigger 30px below the viewport top. Space closed it. |
| 005 | Desktop zoom reached 1.04 with a 200ms transition. Focused badge transition was 0s. Mobile badge stayed stationary. |
| 006 | Submit offset stayed constant through all corrections at 320, 390 and 1280px. Draft link appeared without sending mail. |

The desktop hero matched the previous composition. Mobile checks used a resized browser. Physical touch, slow playback, text-only zoom and OS reduced-motion switching remain unverified. The plans reserve extra room below shorter cards and 4.8px more per empty field. Anchor jumps are immediate for all input methods.

## Scope and evidence

The production source maps matched all 40 project JavaScript modules and all eight CSS sources in the bundle. React 18.3.1, React Router 7, Framer Motion 11.11.17, plain scoped CSS and native scrolling provide the active UI. `src/App.js:14` opts into user motion preferences. `src/styles/tokens.css:4` supplies `--rx-ease:cubic-bezier(.22,1,.36,1)`. The design calls for editorial Rexton-style motion, including a scroll-scaled process image, a staggered desktop showcase and one-time reveals. Old unrouted components and unused styles were excluded.

The app has no command palette, global shortcut dispatcher, dropdown widget or toast stack in this checkout. The keyboard handlers serve the carousel and the menu dialog. The menu at `src/components/Navbar.jsx:42` opens immediately and Escape restores focus. `src/components/ui/Accordion.jsx:9` changes `hidden` immediately. `src/components/ContactForm.jsx:34` through line 37 select one inline form status at a time. The fixes address separate observed issues without introducing those absent widgets.

| Expected usage | Surfaces and disposition |
| --- | --- |
| Repeated while browsing | Tab, carousel arrows, buttons, dots and swipes, project cards, nav links, text links, menu arrows and CTA hovers. Prioritize 001–003 and 005. Keep short color feedback. |
| Occasional | Menu open/close, accordion switches, hash navigation, form borders, validation and draft/status feedback. Keep immediate state changes and address displacement with 001, 004 and 006. |
| Once per mount or newly viewed section | Hero portrait, introduction, section headings, biography, milestones, career, development, strengths, expertise and gallery reveals. Keep the composition and timing except when they obscure focus. |
| Continuous while scrolling Home | Showcase columns and process media follow scroll progress. Preserve bounded transforms and native scrolling. Profile on hardware before considering performance work. |

These are interaction tiers, not analytics. The audit covered purpose and frequency, easing and duration, physical origin, interruption, performance, accessibility, cohesion and missing motion. No active `ease-in`, `transition: all`, `scale(0)`, or trigger-origin mismatch was found. The repeated slide effect is a new keyed element on each change. A shorter fade alone cannot stabilize the controls. No measured frame-loss claim or library migration is warranted.

## Browser checks

The existing production build was served locally and inspected with the in-app browser's Playwright controls. At 1280 × 720 and 390 × 844 the project, home, contact and About sections rendered without an error overlay. No warnings or errors were captured during the sampled flows. Evidence came from live focus, computed styles, bounding rectangles, slide counts, screenshots and same-position clicks. The 390px checks used a resized browser. Hardware touch, frame pacing under load and live OS motion-preference changes still need the checks in the plans. The form check used local validation and draft mode. No message was sent.

This audit wrote only these Markdown files. It reused the existing build, with no installation, rebuild, test run, deployment or application edit.
