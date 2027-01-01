# 005 — Shorten hover feedback and respect input preferences

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: MEDIUM
- **Category**: Easing and duration, accessibility, cohesion
- **Estimated scope**: Three stylesheets, one shared duration token and scoped selectors

## Problem

Project images can spend 650ms zooming during a quick scan. The badge also travels on keyboard focus. The hover translations have no input guard. The reduced-motion rule in `src/styles/motion.css:1` shortens durations to `.01ms!important` but does not prevent these end-state transforms. Touch hover behavior varies by device. No dropped frames were measured.

Current fragments in `src/styles/projects.css:1` follow.

```css
.rx-project-media>img{width:100%;height:auto;transition:transform .65s var(--rx-ease);box-shadow:0 20px 70px #0004}
.rx-project-card a:hover .rx-project-media>img{transform:scale(1.04)}
.rx-project-open{position:absolute;top:50%;left:50%;width:66px;height:66px;display:grid;place-items:center;background:var(--rx-accent);color:white;border-radius:50%;transform:translate(-50%,-35%);opacity:0;transition:opacity .25s,transform .35s}
.rx-project-card a:hover .rx-project-open,.rx-project-card a:focus-visible .rx-project-open{opacity:1;transform:translate(-50%,-50%)}
```

`src/styles/rexton.css:1` has the two arrow movements.

```css
.rx-menu nav a span{font-family:var(--rx-body);font-size:30px;transition:transform .2s}
.rx-menu nav a:hover span{transform:translate(4px,-4px)}
.rx-arrow-box svg{transition:transform .35s var(--rx-ease)}
.rx-arrow-link:hover .rx-arrow-box svg{transform:translateX(4px)}
```

## Target

Use `200ms ease` on fine-pointer hovers. Keep the existing 1.04 scale and 4px offsets only when the primary device can hover, has a fine pointer and allows motion. Remove badge travel, keep its center position on desktop, and show its keyboard focus state immediately. Keep small-screen badges permanently visible in their lower-right corner. Color feedback and focus outlines remain available.

## Repo conventions to follow

`src/styles/tokens.css:4` owns `--rx-ease:cubic-bezier(.22,1,.36,1)`. Keep it for the existing entrance treatment. Add `--rx-hover-duration:200ms` inside the same `:root`, matching the existing `.2s` menu and text-link timing. Use CSS `ease` for hover, as already implicit on the menu arrow. The responsive cutoff is 767px.

## Steps

1. [x] Inspect a screenshot-based project on `/project`, then a card with artwork. Tab through both. Record the current badge position, zoom duration and arrow transforms. Set reduced motion before a fresh load and verify that the original hover selectors still set their transformed end states.
2. [x] Add the duration token above in `src/styles/tokens.css`. In `src/styles/projects.css` remove the image transition from the base `.rx-project-media>img` and remove the unguarded hover scale. For `.rx-project-open` keep dimensions, position, color and shape. Set the base transform to `translate(-50%,-50%)` and opacity to 0. Remove its old transition and combined hover/focus rule. Put these rules before the existing media queries.

```css
@media (hover: hover) and (pointer: fine) {
  .rx-project-card a:hover .rx-project-open { opacity: 1; }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .rx-project-card .rx-project-media > img { transition: transform var(--rx-hover-duration) ease; }
  .rx-project-card a:hover .rx-project-media > img { transform: scale(1.04); }
  .rx-project-card .rx-project-open { transition: opacity var(--rx-hover-duration) ease; }
}
.rx-project-card a:focus-visible .rx-project-open { opacity: 1; transition: none; }
```

3. [x] Keep the mobile `.rx-project-open{width:48px;height:48px;top:auto;left:auto;right:14px;bottom:14px;opacity:1;transform:none}` at `src/styles/projects.css:3`. Delete the now-redundant mobile combined hover/focus `{transform:none}` rule. No hover or focus state should override the mobile position.
4. [x] In `src/styles/rexton.css` retain the menu span's font declarations. Remove its transition, the standalone SVG transition, and the two unguarded arrow transform rules quoted above. Insert these styles as their sole replacement.

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .rx-menu nav a span, .rx-arrow-box svg { transition: transform var(--rx-hover-duration) ease; }
  .rx-menu nav a:hover span { transform: translate(4px,-4px); }
  .rx-arrow-link:hover .rx-arrow-box svg { transform: translateX(4px); }
}
```

## Boundaries

Edit only `src/styles/tokens.css`, `src/styles/projects.css` and `src/styles/rexton.css`. Do not touch the app-wide reduced-motion override, nav colors, artwork rotations, scroll effects, project aspect ratios or the static position of the mobile badge. No new libraries, JavaScript hover detection, `transition: all` or `will-change`. If another plan has extended category text selectors, preserve them. Stop and report if the quoted motion rules differ.

## Verification

- **Mechanical** — Run `rg -n -o 'rx-hover-duration|prefers-reduced-motion: no-preference|transition:transform \.65s|transition:transform \.35s' src/styles`. Expect the token, guarded consumers and no old transform times on those targets. Run `npm test -- --watchAll=false --runInBand src/pages/ProjectPages.test.jsx src/components/Navbar.test.jsx` and `npm run build`. Expect pass.
- **Feel check** — Run `npm start`. At 1280 × 720 sweep across project cards, reverse midway, and hover the home CTA and the expanded menu links. Images and arrows should settle within 200ms. A focused project gets an immediate stationary badge and an outline. Artwork cards have no image to zoom but retain the same badge.
- **Slow and reduced motion** — At 10% playback the pointer transition should reverse from its current value. Under reduced motion the scale and icon translations never apply, even at rest. Hover still identifies a clickable card. At 390 × 844 and on a touch device, confirm tapping never leaves a translated arrow or zoomed image and the bottom-right badge stays visible. Check a coarse pointer at tablet width too.
- **Done when** — No hover transform applies without all three media conditions, keyboard focus has no animated entrance, and no other product motion changed.
