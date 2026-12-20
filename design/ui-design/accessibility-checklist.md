# Accessibility checklist

Target: **WCAG 2.2 AA**. Scope: card page and QR studio. Design guidance follows the repo's hi-fi rule; results below separate what was checked from what still needs a real device.

## Perceivable

- [x] **Contrast, normal text:** lowest body pair is muted on paper at 5.23:1; QR canvas body 6.43:1; warning 8.26:1; success 7.64:1; error 5.42:1. See `color-roles.md` for the full table.
- [x] **Contrast, large text:** hero name 12.31:1; panel title 14.45:1.
- [x] **Contrast, non-text:** focus ring 5.35:1; input border on surface/paper distinguishable; button surfaces differ from panels by gradient and shadow. Placeholder `#62716A` is 5.05:1.
- [x] **Color is not the only signal:** status notes pair an icon and text with color; link rows use labels and arrow icons; the error field uses text and `aria-invalid`.
- [x] **Text resize:** sizes use rem/clamp and layouts wrap; no fixed-height text containers. Checked at default zoom only; run 200% browser zoom before launch.
- [x] **Reflow:** layout stacks at ≤880 px and uses fluid widths; no horizontal scroll observed at 390 px and 1440 px; 320 px uses tighter padding.
- [x] **Images:** photo has empty alt (name is adjacent); decorative SVG sprite, icons, watermark and arc decoration are `aria-hidden`; QR SVG has `role="img"` and a title.
- [x] **Motion:** enter and hover motion are short and non-essential; `prefers-reduced-motion` collapses all durations to 0.01 ms.
- [ ] **Forced colors / high contrast:** not tested. Before launch, check the save button and QR poster in Windows High Contrast.

## Operable

- [x] **Keyboard:** every action is a native link or button, or a native input in a form. No custom key handlers.
- [x] **Focus order:** card: skip link → Save to contacts → each linked detail row. QR: brand → Preview card → Public card link → Update → Download PNG → Download SVG → Print poster.
- [x] **Focus visible:** 3 px `#1F6F5C` outline with 3 px offset; skip link slides in at top-left. Not removed by any rule.
- [x] **Skip link:** first focusable element on the card jumps to `#contact-details`.
- [x] **Target size:** save button 74–78 px tall; detail rows 64–68 px; QR buttons and input 52 px; top bar links 44 px; skip link 40+ px. All exceed the 24 px WCAG 2.2 minimum and the project's 44 px goal.
- [x] **No keyboard trap:** no modal in the app; print dialog is browser-owned.
- [x] **No timing requirement:** card has no carousel, autoplay or session timeout. Toast is non-essential; messages persist in the status note where needed.
- [ ] **Mobile screen reader pass:** not run on VoiceOver or TalkBack. Snapshot review shows labelled regions, labelled save link, and labelled detail links.

## Understandable

- [x] **Page language:** `<html lang="en">` on both pages.
- [x] **Page titles:** `{name} — {role}` on the card; `Card QR code — Bcards` on the studio.
- [x] **Headings:** one `h1` per page; card sections use `h2`; no skipped levels.
- [x] **Labels:** URL field has a visible label; save link's accessible name includes the owner's name; detail rows read "Label: value".
- [x] **Errors:** invalid URL shows a specific message and `aria-invalid="true"`; no generic "Something went wrong" where the cause is known. Error panel on the card is `role="alert"`.
- [x] **Consistent help:** URL helper stays visible; warning and success notes appear in the same location.
- [x] **No unexpected context change:** external links (Website, LinkedIn) open in a new tab and show an up-right arrow.

## Robust

- [x] **Valid structure:** landmarks `main`, `header`, `section`, `footer`; lists for detail rows; form for URL input; buttons have `type`.
- [x] **Status messages:** QR note `role="status"`; field error `role="alert"`; toast `role="status"` and `aria-live="polite"`; detail mount `aria-live="polite"`.
- [x] **Name, role, value:** native controls only; no ARIA widget rewritten by hand.
- [x] **No keyboard trap from iframes:** app pages have no iframes. Design preview docs use iframes for documentation only.
- [x] **Console:** zero console errors during Chromium checks on both pages.

## Screen-specific keyboard map

**Card page**

| Key | Result |
|---|---|
| Tab (first press) | Skip link appears at top-left |
| Enter on skip link | Focus moves to contact details |
| Tab | Save to contacts |
| Tab | Email row → Phone row → Website row (LinkedIn if present) |
| Enter on a row | Opens mail, phone, website or LinkedIn |
| Enter on save | Requests contact file; busy state runs; resets on pageshow |

**QR studio**

| Key | Result |
|---|---|
| Tab | Brand → Preview card → URL input |
| Enter in URL input | Submits form, updates QR or shows inline error |
| Tab after input | Update → Download PNG → Download SVG → Print poster |
| Enter on Print poster | Opens browser print dialog (poster only) |
| Enter on export with no valid QR | Toast asks for a valid link; focus returns to the input |

## Text alternatives

| Element | Accessible name / treatment |
|---|---|
| Save button | "Save {name} to your contacts" |
| Detail row | "{Label}: {value}" |
| QR SVG | "Scan to open {name}’s digital card" |
| QR poster | Region "QR poster preview" |
| Brand mark, icons, avatar initials, watermark | Hidden from assistive tech |
| Photo | `alt=""` because the name is adjacent |
| Poster visual instruction | Real text: "Scan to save my contact" |

## Still to verify before launch

- [ ] VoiceOver on iOS Safari: save link announces name, contact preview opens, focus returns after cancel.
- [ ] TalkBack on Android Chrome: same save flow, plus the URL field on `/qr.html`.
- [ ] 200% browser zoom at 1280 px wide; 400% reflow at 320 px equivalent.
- [ ] Windows High Contrast / forced-colors mode for the dark hero and QR poster.
- [ ] Physical print: QR quiet zone, contrast and scan reliability on paper.
- [ ] Real iPhone and Android contact preview behavior. Chromium only confirms the download request, not the native contact sheet.
