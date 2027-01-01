# 004 — Keep the newly opened accordion heading in view

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: MEDIUM
- **Category**: Physical continuity, accessibility
- **Estimated scope**: Two files, one ref, a layout effect and focused tests

## Problem

On Home at 390 × 844, opening Frontend engineering added a 452px panel. With Backend & APIs centered, opening it closed the first panel and moved the new trigger to about −52px from the viewport top. The selected heading disappeared above the screen. The panel had no animation and a computed transition duration of 0s. Changing easing cannot solve this.

`src/components/ui/Accordion.jsx:3`, `src/components/ui/Accordion.jsx:8` and `src/components/ui/Accordion.jsx:9` contain the following excerpts.

```jsx
const [expanded, setExpanded] = useState(null);
onClick={() => setExpanded(open ? null : item.id)}
<div id={panelId} role="region" aria-labelledby={`${panelId}-button`} hidden={!open} className="rx-accordion-panel">{item.content}</div>
```

The underlying CSS in `src/styles/sections.css:1` is `.rx-accordion-panel[hidden]{display:none}`. Expertise and FAQ share this component. The issue was reproduced on Expertise.

## Target

Retain immediate, one-at-a-time toggling for keyboard and pointer. After switching directly from one expanded item to another, bring the new button back **only** if the layout change put any of it outside the viewport. Use one instant nearest-edge scroll before paint. No extra entrance or delay.

## Repo conventions to follow

`src/components/RouteScroll.jsx:17` uses `behavior: 'instant'`. Use native scrolling and React refs. Keep the existing native buttons, `aria-controls`, `aria-expanded`, panel IDs and `hidden` behavior. `src/setupTests.js:11` already mocks `scrollIntoView`.

## Steps

1. [x] Add two regression cases to `src/components/ui/Accordion.test.jsx` using its existing two-item fixture. Render `<Accordion items={items} idPrefix="expertise" />`, click Frontend, clear `HTMLElement.prototype.scrollIntoView.mockClear()`, then use `jest.spyOn(second, 'getBoundingClientRect').mockReturnValue({ top: -52, bottom: 24 })` on the Backend button. Focus Backend and press Enter. Expect one call with `{ behavior: 'instant', block: 'nearest', inline: 'nearest' }`, Backend still focused, and only its panel visible. Repeat with `{ top: 120, bottom: 196 }` and expect no scroll. Restore spies after each case. Run the suite and verify the clipped case fails first.
2. [x] Add `useLayoutEffect` and `useRef` to the React import in `src/components/ui/Accordion.jsx`. Immediately after the expanded state add the following instance-local correction. Read the geometry after React has applied both panel states.

```jsx
const pendingTrigger = useRef(null);
useLayoutEffect(() => {
  const button = pendingTrigger.current;
  pendingTrigger.current = null;
  if (!button || !button.isConnected) return;
  const { top, bottom } = button.getBoundingClientRect();
  if (top < 0 || bottom > window.innerHeight) {
    button.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
  }
}, [expanded]);
```

3. [x] Replace only the existing button's `onClick` prop with this version.

```jsx
onClick={event => {
  pendingTrigger.current = expanded !== null && !open ? event.currentTarget : null;
  setExpanded(open ? null : item.id);
}}
```

## Boundaries

Touch only `src/components/ui/Accordion.jsx` and its test. No height tween, scroll lock, forced focus, timer, added dependency, per-frame measurements or change to FAQ grid layout. No scrolling on initial expansion, collapse or a still-visible switch. Stop and report if the component now supports multiple open items or has different event handling.

## Verification

- **Mechanical** — Run `npm test -- --watchAll=false --runInBand src/components/ui/Accordion.test.jsx` followed by `npm run build`. Expect pass, including the previous Enter and Space test.
- **Feel check** — Run `npm start`. At 390 × 844 on Home, open Frontend engineering, scroll until Backend & APIs is around the middle, and activate it. The whole heading must stay in the viewport. Repeat with Enter and Space, reverse the order, toggle the same item, and switch FAQ rows on desktop at 1280 × 720. A still-visible heading must not trigger automatic centering.
- **Slow and reduced motion** — At 10% playback and again with reduced motion, inspect the frame immediately following activation. The new state is visible immediately and there is no long scroll, intermediate hidden focus, delayed correction or second movement.
- **Done when** — All sampled switches leave the new heading visible, one panel at most is open, and rapid input does not queue scroll actions.
