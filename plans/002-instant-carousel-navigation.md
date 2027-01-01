# 002 — Remove the carousel entrance on every selection

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: HIGH
- **Category**: Purpose and frequency, interruptibility
- **Estimated scope**: One stylesheet, two deletions

## Problem

On `/project` two ArrowRight presses advanced the live count from 1 to 2 to 3 while focus correctly stayed in Featured projects. Each incoming slide initially had computed opacity 0 and animation duration 0.4s. The state changes promptly but the visual content keeps fading back in. Both mobile home carousels share the same rule.

`src/components/ui/Carousel.jsx:16` and `src/components/ui/Carousel.jsx:19` currently handle navigation and mount a fresh keyed element.

```jsx
onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } }}
<div className="rx-carousel-slide" key={typeof items[selected] === 'object' ? items[selected].id || items[selected].slug : items[selected]}>{renderItem(items[selected])}</div>
```

`src/styles/sections.css:1` and `src/styles/sections.css:2` supply the only use and definition.

```css
.rx-carousel-slide{animation:rx-slide-in .4s var(--rx-ease)}
@keyframes rx-slide-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
```

## Target

The selected content is fully visible on its first paint for ArrowLeft, ArrowRight, Enter/Space on controls, pointer clicks, dots and completed swipes. Use no entrance, delay, translation or replacement fade. Keep the active dot and live announcement as feedback. Each keyed slide is new. There is no existing animated element here that needs a spring or reversal.

## Repo conventions to follow

`src/components/ui/Accordion.jsx:8` already changes discrete state directly on activation. `src/components/ui/Carousel.jsx:11` through line 14 preserve focus before replacing content. The current React implementation can stay intact.

## Steps

1. [x] Run `rg -n -o 'rx-slide-in' src` and expect two hits in `src/styles/sections.css`. On the original `/project` focus the featured link and press ArrowRight twice. Observe the new slide animation in DevTools.
2. [x] Delete only the exact `.rx-carousel-slide{animation:...}` rule shown above from the long first line of `src/styles/sections.css`. Preserve adjacent `.rx-carousel`, `.rx-carousel-controls` and any sizing rules.
3. [x] Remove only the complete `@keyframes rx-slide-in` block. The default CSS state is visible and stationary. No replacement selector is necessary.

## Boundaries

No edits outside `src/styles/sections.css`. Preserve keyed rendering, focus restoration, wraparound, touch threshold, active dots, live status and responsive breakpoints. Leave hero, gallery entrances and the shared easing token alone. No new libraries, autoplay, JavaScript input tracking, or added tests for literal CSS. Stop and report if the animation has acquired other consumers or the cited CSS no longer matches.

## Verification

- **Mechanical** — `rg -n -o 'rx-slide-in' src` should have no matches (exit 1). Run `npm test -- --watchAll=false --runInBand src/components/ui/Carousel.test.jsx src/pages/ProjectPages.test.jsx` and `npm run build`. Expect pass.
- **Feel check** — Run `npm start`. At `/project` press Right, Right, Left starting on the first link. Confirm MyUOJ, VELX-POS, MyUOJ with the matching dot and exactly one current slide. Hold an arrow, release, then reverse. Activate Next using Enter and Space. Every press must display the selected card immediately.
- **Slow and reduced motion** — At 10% playback no slide entrance should appear. The visible slide should have computed `animation-name: none`, `opacity: 1` and `transform: none`. Repeat under reduced motion. At 390 × 844 try both home sliders, including a real-phone horizontal swipe and vertical page scroll. Check the announcement once per change.
- **Done when** — All three carousels change without flashing or losing keyboard focus. Content height stability is a separate issue outside this edit.
