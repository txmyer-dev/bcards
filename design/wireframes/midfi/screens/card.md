# Screen: Card (`/`)

**Job:** answer "Who is this?" and "How do I save them?" in one screen.

**FRs:** FR-001, FR-002, FR-003, FR-004, FR-008, FR-009. **Stories:** US-001, US-002, US-003, US-006.

## Frame

**Mobile (375×812):** full-bleed page. Hero panel spans the width, 28 px top padding, 22 px sides, 34 px bottom, 32 px bottom radius. Panel follows on paper with 28 px top, 22 px sides. Save button starts at about 536 px and ends at 612 px, inside the first viewport. Details follow; page scrolls roughly 1,050 px total.

**Desktop (1440×900):** canvas with two soft radial washes. Shell is `min(100%, 1060px)`, 700 px tall, centered, radius 36 px, soft double shadow. Grid `1.06fr / 0.94fr`: hero ~562 px, panel ~498 px. Padding clamps from 36–48 px. At 881–980 px the arrow in the save button is hidden and padding tightens. At ≤880 px the layout stacks.

## Component instances

| Area | Component | Content / props |
|---|---|---|
| Hero | Eyebrow | Tape dot + "Digital business card" |
| Hero | Avatar | 84 px desktop / 70 px mobile; photo if set, else tape initials tile; aria-hidden initials |
| Hero | H1 | `name`; Instrument Serif; 50–58 px mobile, 64–78 px desktop |
| Hero | Role line | `role` + 18 px tape separator + `company`; missing parts hidden with the separator |
| Hero | Tagline | `tagline`, max 38ch, hidden when blank |
| Hero | Location | Pin icon + `location`, hidden when blank |
| Hero | Watermark | Decorative initials at 5% cream, bottom-right, aria-hidden |
| Panel | Kicker + title | "One tap. No typing." + "Save my details." |
| Panel | Save button | `href="contact.vcf"`, `type="text/vcard"`, aria-label "Save {name} to your contacts" |
| Panel | Details header | "Contact details" + `{n} details` count |
| Panel | Detail rows | Email (mailto), Phone (tel), Website (https, new tab), LinkedIn (optional, https, new tab), Location (static) |
| Panel | Empty state | One sentence when zero rows exist |
| Panel | Error panel | Hidden unless data fails; alert with direct contact.vcf link |
| Panel | Footer | Mini mark + "Digital card · {name}" |

## State table

| State | Trigger | Result |
|---|---|---|
| Default | Data valid | Hero, save block, rows, footer. `aria-busy="false"` on main. |
| Busy | Save click | Label "Opening contact…"; hint "Choose “Add contact” if your phone asks."; spinner; guarded against a second click; resets after 3.2 s or pageshow. |
| Hover | Pointer over save / row | Save lifts and rotates tile; row tints; icon tile flips; arrow shifts. |
| Focus-visible | Keyboard tab | 3 px focus ring, 3 px offset. Skip link appears at top-left first. |
| Empty | All contact fields blank | One calm sentence in the list; count blank; save button still works. |
| Missing optional | LinkedIn, company, tagline, location, photo, company or role blank | Related element hidden; no dangling separator; avatar falls back to initials. |
| Error | `CARD` missing or no name | Save block and details hidden; error panel shown with contact.vcf link; no uncaught console error. |
| No JS | Scripts blocked | Static sample content remains; noscript note explains details may be stale. |

## Transitions and error handling

- Shell enters with opacity + 14 px rise + 0.992 scale over 0.7 s, once. No scroll-triggered motion.
- Links use native navigation. No client-side router.
- Photo load error swaps to initials instantly.
- Data read is guarded by `try/catch`; any failure reaches the error panel.

## Content edge cases

- **Long name:** wraps at spaces or anywhere; balance applied. Watermark uses same initials.
- **Long email or URL:** value wraps anywhere; row grows; no horizontal scroll.
- **No company:** role shows alone; separator hidden.
- **Only company:** company shows in the role slot; role and separator hidden.
- **Unicode name:** initials use `Array.from` so multi-byte characters do not split.
- **Unsafe link schemes:** dropped by `safeUrl`; row is hidden.
- **Phone with formatting:** display keeps formatting; `tel:` strips to digits and plus sign.
- **Invalid email:** hidden, not linked.

## Accessibility notes

- One `h1` (name); section headings are `h2`.
- Landmarks: `<main>`, two labelled `<section>` regions, `<footer>`.
- Text contrast: cream/hero 14.5:1; secondary hero text 8.6:1; ink/paper 16.7:1; muted/paper 6.0:1.
- Target heights: save 74–78 px; rows 64–68 px; skip link 40+ px.
- Detail rows include the label in their accessible name.
- Decorative SVG sprite and icons are `aria-hidden`; icons use `currentColor`.
- Reduced motion: all animation and transitions collapse to 0.01 ms.

## Related FRs

FR-001, FR-002, FR-003, FR-004, FR-008, FR-009.
