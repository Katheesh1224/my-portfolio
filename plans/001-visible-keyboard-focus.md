# 001 — Show focused links immediately

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: HIGH
- **Category**: Purpose and frequency, accessibility
- **Estimated scope**: Five files, one focus override and one scroll policy

## Problem

In a fresh 1280 × 720 `/project` session, Tab from Next slide focused View TicketyBoo at wrapper opacity 0. The next Tab reached View MyUOJ at opacity 0 too. The focus outline lives inside that wrapper. Smooth document scrolling and the delayed reveal compound the problem. From Home, Enter on Explore all professional development also traversed about 2,414 CSS pixels before reaching `/about#development`.

Current excerpts from `src/components/ui/Reveal.jsx:4` and `src/components/home/Hero.jsx:9`, respectively.

```jsx
<motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>
<motion.div initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}>
```

`src/index.css:8` and `src/components/RouteScroll.jsx:13` currently opt into scrolling in two places.

```css
html{position:relative;scroll-behavior:smooth;scroll-padding-top:30px}
```

```jsx
if (element) element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
```

## Target

Focus must expose the link, its outline and its final position in the first paint, with no replay on blur. Let ordinary scrolling keep the original reveals. Use native immediate focus scrolling and instant anchor jumps for both pointer and keyboard. This deliberately also changes click navigation on hash links, avoiding a global input-mode tracker.

## Repo conventions to follow

This is React 18 with Framer Motion 11 and plain CSS. `src/styles/motion.css:1` already uses scoped `!important` to override Motion inline transforms. `src/components/RouteScroll.jsx:17` already uses `behavior: 'instant'` on ordinary route changes. Keep the existing `:focus-visible` outline.

## Steps

1. [x] Reproduce on a fresh `/project` before scrolling the gallery into view. Inspect the wrapper while tabbing from Next slide. In `src/components/RouteScroll.test.jsx:7` strengthen the existing hash test. Temporarily make `window.matchMedia` return `matches: false` for the test with `jest.spyOn(window, 'matchMedia').mockImplementation(query => ({ matches: false, media: query }))`, restoring it in `finally`. Replace the loose scroll assertion with `await waitFor(() => expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' }))`. Verify failure against the original smooth branch. The normal test setup simulates reduced motion.
2. [x] In `src/components/ui/Reveal.jsx` export a named handler alongside the default export. Attach `onFocusCapture={finishRevealOnFocus}` to the existing Motion div. Use a marker that remains until that instance unmounts so an early blur cannot hide it again.

```jsx
export function finishRevealOnFocus(event) {
  event.currentTarget.setAttribute('data-rx-revealed', 'true');
}
```

3. [x] In `src/components/home/Hero.jsx` import `{ finishRevealOnFocus }` from `'../ui/Reveal'`. Attach the same handler to the intro Motion div containing View projects. Leave the portrait alone. In `src/styles/motion.css` append this rule **outside** the reduced-motion media block.

```css
[data-rx-revealed="true"] { opacity: 1 !important; transform: none !important; }
```

4. [x] In `src/index.css` replace only the root `scroll-behavior:smooth` with `scroll-behavior:auto`. In `src/components/RouteScroll.jsx` use `if (element) element.scrollIntoView({ behavior: 'instant', block: 'start' });`. Preserve the 30px padding, hash decoding, retry limit, cleanup, and no-hash behavior.

## Boundaries

Only edit those five files. Do not drop links from the tab order, hide them from assistive technology, force focus on page load, or change the original unfocused reveal, tilt, or parallax. No dependencies, timers, or global key listeners. If the cited anchors have drifted, stop and report which ones changed.

## Verification

- **Mechanical** — Run `npm test -- --watchAll=false --runInBand src/components/RouteScroll.test.jsx src/pages/ProjectPages.test.jsx src/components/Navbar.test.jsx` and `npm run build`. Expect all tests and the build to pass.
- **Feel check** — Run `npm start`. At 1280 × 720 reload `/project` and tab rapidly through the slider controls into the grid. Each focused card must appear immediately at opacity 1 with no residual 28px displacement. Shift+Tab immediately. No card should disappear again. Check the home CTA, skip link, footer Back to top and `/about#development` using Enter. Confirm regular scrolling still reveals unfocused cards.
- **Slow and reduced motion** — At 10% animation playback, inspect the focused wrapper's computed opacity and transform on the first frame, then blur. With reduced motion enabled before reload, links and anchors must still be immediate. Test both directions of the preference.
- **Done when** — Focus is visible immediately, scroll jumps land on their targets, and unfocused marketing motion still runs in normal mode. JSDOM alone cannot verify these paint and scroll checks.
