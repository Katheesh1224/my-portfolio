# 003 — Keep mobile carousel controls under the finger

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: HIGH
- **Category**: Interruptibility, layout stability
- **Estimated scope**: Five files, one optional sizing prop and two home call sites

## Problem

On Home at 390 × 844, switching Professional development from AI Horizons to Google ExploreCSR Symposium raised the slide height from 340 to 373.75 CSS pixels. Next moved down 33.75px. A second tap at the old center left the third card selected. Selected projects also changed its internal control offset from 389.875 to 427.275px as titles wrapped. Browser scroll anchoring sometimes hid that second shift.

The active item alone determines the space above the controls. `src/components/ui/Carousel.jsx:3` and `src/components/ui/Carousel.jsx:19` currently contain these fragments.

```jsx
export default function Carousel({ items, renderItem, label, className = '' }) {
<div className="rx-carousel-slide" key={typeof items[selected] === 'object' ? items[selected].id || items[selected].slug : items[selected]}>{renderItem(items[selected])}</div>
```

The two opt-in call sites are `src/components/ProjectShowcase.jsx:17` and `src/components/home/DevelopmentSection.jsx:10`.

```jsx
<Carousel items={selected} label="Selected projects" renderItem={project => <ProjectCard project={project} />} />
<Carousel items={highlights} label="Professional development" renderItem={item => <DevelopmentCard item={item} index={highlights.indexOf(item)} />} />
```

Current sizing excerpts from `src/styles/sections.css:5` and `src/styles/projects.css:3` follow.

```css
.rx-development-card{min-height:340px;padding:28px}
.rx-showcase .rx-project-media{aspect-ratio:1.1}
.rx-project-card h3{font-size:22px;line-height:1.7;margin-top:20px}
.rx-project-card>a>p{font-size:13px}
```

## Target

Size the stage to the tallest item at its current width using a single CSS Grid cell. The visible item and noninteractive sizing copies share that cell. Keep a single active link and one live count. No animation, fixed pixel heights, invisible duplicate links, extra image downloads, or layout reads on slide changes. At a fixed width the controls must remain within 1 CSS pixel of their original position. Allow resizing when fonts, viewport or text scale change.

## Repo conventions to follow

Keep the render-prop interface and the `id || slug` keys already used in `src/components/ui/Carousel.jsx:7`. The development card in `src/components/home/DevelopmentSection.jsx:7` contains text and a decorative SVG only. Project media already use the mobile aspect ratio above. Reuse the existing title and caption typography.

## Steps

1. [x] At 390 × 844, center the second Professional development card and press Next twice at the same screen point. Record both the slide and the control row's top relative to the carousel. Also switch between VELX-POS and Gynecology Ward Management System on Home. Check this baseline before editing.
2. [x] In `src/components/ui/Carousel.jsx` accept optional `renderSizer` alongside `renderItem`. Assign the existing keyed slide JSX unmodified to `const activeSlide` immediately before the section return. Replace its old location with the following expression. Keep controls and live region after the expression. Both opt-in item lists contain objects with unique IDs or slugs.

```jsx
{renderSizer ? (
  <div className="rx-carousel-stage">
    {items.map((item, position) => (
      <div key={item.id || item.slug} className="rx-carousel-measure" aria-hidden="true">
        {renderSizer(item, position)}
      </div>
    ))}
    {activeSlide}
  </div>
) : activeSlide}
```

3. [x] Append the following standalone rules to `src/styles/sections.css`. Do not modify its existing first line, which may also be edited to remove the old slide entrance. The active card stays top-aligned. Only the empty space below shorter content varies.

```css
.rx-carousel-stage { display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; }
.rx-carousel-stage > * { grid-area: 1 / 1; min-width: 0; }
.rx-carousel-measure { visibility: hidden; pointer-events: none; }
```

4. [x] In `src/components/home/DevelopmentSection.jsx` add `renderSizer={(item, position) => <DevelopmentCard item={item} index={position} />}` only to the mobile carousel. Leave the desktop grid unchanged.
5. [x] In `src/components/ProjectShowcase.jsx` add this prop only to the Selected projects carousel. The empty media block borrows the visible image's aspect ratio. Use no `ProjectVisual`, `Link`, IDs or focusable descendants in these copies.

```jsx
renderSizer={project => (
  <article className="rx-project-card rx-project-size">
    <div className="rx-project-card-image"><div className="rx-project-media" /></div>
    <h3>{project.title}</h3>
    <p>{project.category}</p>
  </article>
)}
```

6. [x] In `src/styles/projects.css:1` extend `.rx-project-card> a>p{color:var(--rx-muted);font-size:14px;margin-top:5px}` by adding `,.rx-project-size>p` before the opening brace. Do the same for `.rx-project-card>a>p{font-size:13px}` in the mobile query on line 3. This matches the real category's margin and font settings. Check the measured title and caption heights against the active card.

## Boundaries

Do not opt the featured `/project` carousel into sizing, change the 767px breakpoint, remount controls, or put hidden tabs, duplicate live regions, full project images or interactive elements in sizing copies. Preserve the existing empty-list return, identity reset, swipe, focus and wrapping behavior. Use no dependencies or animated dimensions. If unrelated source drift invalidates an anchor, stop and report. Removal of `rx-slide-in` from the stylesheet is expected and independent.

## Verification

- **Mechanical** — Run `npm test -- --watchAll=false --runInBand src/components/ui/Carousel.test.jsx src/pages/ProjectPages.test.jsx src/App.test.js` and `npm run build`. Expect pass. In the browser, check that the Selected projects region contains just one link, and that `document.querySelectorAll('.rx-carousel-measure :is(a,button,input,img,[tabindex])').length` is 0.
- **Feel check** — Run `npm start`. On Home at 320, 390 and 767 CSS pixels wide, cycle all six projects and all four development cards in both directions after fonts settle. Measure `controls.getBoundingClientRect().top - carousel.getBoundingClientRect().top` with the controls wrapper and its enclosing carousel. Its spread must be at most 1px per carousel per width. At 390 × 844 repeat the same-point tap from slide 2 twice. It must reach slide 4 without moving the finger. Try swipes on a phone.
- **Slow and reduced motion** — At 10% playback the row stays put throughout each change. Repeat with reduced motion and at 200% zoom. Resize across 767/768px and back. Text can grow freely, controls must remain reachable, and no invisible cards may be announced or tabbed into.
- **Done when** — The tallest item defines the space, buttons stay put, no extra screenshots load for measurement, and desktop grids plus the featured carousel remain unchanged.
