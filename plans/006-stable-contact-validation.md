# 006 — Reserve space for inline contact errors

- **Status**: DONE
- **Commit**: `a5f6f04` on `NEW-UI`
- **Severity**: MEDIUM
- **Category**: Physical continuity, layout stability
- **Estimated scope**: Two files, two field templates and scoped CSS

## Problem

On `/contact` at 390 × 844 an empty submission added three errors. The submit button's top relative to the form changed from 579.1 to 671.5 CSS pixels, then to 640.7 after correcting the name. Each inserted line costs 30.8px. These are inline errors plus one mutually exclusive form status. There is no toast queue. Keep the focused first invalid field and readable feedback.

`src/components/ContactForm.jsx:29` and `src/components/ContactForm.jsx:30` conditionally insert these paragraphs.

```jsx
{errors[name] && <p id={`${id}-${name}-error`} className="rx-field-error">{errors[name]}</p>}
{errors.message && <p id={`${id}-message-error`} className="rx-field-error">{errors.message}</p>}
```

Current sections of `src/styles/contact.css:1` follow.

```css
.rx-form-field{margin-bottom:26px}
.rx-field-error{color:#ff7e8e!important;font-size:13px;line-height:1.6;margin-top:10px}
```

## Target

Use the existing space below each field for a permanent one-line error slot. Let longer text wrap and grow without clipping. A single-line error must change the submit offset by at most 1 CSS pixel. Show and clear validation immediately for everyone. Keep the separate status block below the button content-sized. This change intentionally addresses movement above the button, not the total form height.

## Repo conventions to follow

Preserve `useId`, the existing conditional `aria-describedby`, `aria-invalid` and the focus call at `src/components/ContactForm.jsx:19`. The existing error font size is 13px, line-height 1.6 and top gap 10px. Reuse those exact values. The field spacing becomes 30.8px when empty instead of 26px. Do not add 30.8px on top of the old gap.

## Steps

1. [x] On the current local `/contact` record `document.querySelector('.rx-form-submit').getBoundingClientRect().top - document.querySelector('.rx-contact-form').getBoundingClientRect().top` before and after submitting the empty form. Correct one field at a time and repeat. Use only local validation and draft mode.
2. [x] In `src/components/ContactForm.jsx` render both error paragraphs unconditionally, removing just the surrounding conditional expressions. Their existing IDs and error expressions stay unchanged. Do not put whitespace or alternative content inside empty paragraphs.

```jsx
<p id={`${id}-${name}-error`} className="rx-field-error">{errors[name]}</p>
<p id={`${id}-message-error`} className="rx-field-error">{errors.message}</p>
```

3. [x] In `src/styles/contact.css` replace the field margin rule above with the following. Keep the existing `.rx-field-error` base rule. Direct-child scoping prevents the separate network error block, which also uses that class, from inheriting the slot styles.

```css
.rx-form-field { margin-bottom: 0; }
.rx-form-field > .rx-field-error { min-block-size: 1.6em; }
.rx-form-field > .rx-field-error:empty { visibility: hidden; }
```

4. [x] Check the name, email and message controls. Empty slots must occupy space but have no text, no announcement, no associated description and no tab stop. Each actual error must be referenced by that field's `aria-describedby` until the visitor edits it.

## Boundaries

Only edit `src/components/ContactForm.jsx` and `src/styles/contact.css`. No new notification system, animation, validation timing, transport change, fixed height, absolute-positioned text, duplicate live regions, or dependencies. Keep `status`, the form-level alert, local draft, pending, server success and failure paths untouched. If the quoted field markup or typography differs, stop and report the drift.

## Verification

- **Mechanical** — Run `npm test -- --watchAll=false --runInBand src/components/ContactForm.test.jsx src/lib/contact.test.js` and `npm run build`. Expect all to pass. Local tests simulate both transport outcomes. Never send a real message during this check.
- **Feel check** — Run `npm start`. At 390 × 844 and 1280 × 720 submit empty, correct name, then email, then message. Compare the relative offset above at each step. The button stays put within 1px for one-line messages. First invalid field retains focus and each error is announced through its own association. Confirm a valid local draft still exposes Open prepared email without opening it.
- **Slow and reduced motion** — At 10% playback and with reduced motion on, errors must appear on the first frame without animating layout. Check 320px width and 200% text zoom. Wrapped text may increase height, never obscure the following field or button. Recheck the empty slot after clearing a wrapped error.
- **Done when** — The normal three-error case and one-by-one corrections no longer move the button, wrapping remains readable and the existing inline status behavior is preserved.
