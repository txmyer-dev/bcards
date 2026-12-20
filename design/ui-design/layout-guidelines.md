# Layout guidelines

## Grid and page frames

**Card page**

- Canvas: `min-height: 100dvh`, grid centered, 40 px vertical and 24 px horizontal padding on desktop.
- Shell: `min(100%, 1060px)`, two columns `1.06fr / 0.94fr`, radius 36 px, clipped with `overflow: hidden`.
- Hero: padding `clamp(36px, 4.4vw, 48px)`, bottom padding `clamp(32px, 3.8vw, 42px)`, min-height `clamp(620px, 100dvh - 80px, 700px)`.
- Panel: padding `clamp(32px, 4.2vw, 48px)`, bottom padding `clamp(26px, 3.4vw, 36px)`.
- Mobile (≤880 px): page becomes a block; hero gets 28/22/34 px padding and 32 px bottom radius; panel gets 28/22/26 px; shell loses radius and shadow.
- Small mobile (≤360 px): side padding 18 px; save arrow hidden; save icon tile 44 px.

**QR studio**

- Top bar: max 1120 px, 24 px sides, 44 px minimum link height.
- Layout: max 1120 px, grid `minmax(320px, 430px) / minmax(0, 1fr)`, gap `clamp(36px, 6vw, 80px)`, padding 28 px top / 24 px sides / 64 px bottom.
- Poster: 32 px top, 30 px sides, 28 px bottom; radius 30 px; top strip 7 px.
- Controls: max 540 px; actions grid 2 columns with the primary spanning both.
- Mobile (≤880 px): one column, poster max 420 px, panel max 520 px.

## Density and rhythm

- The page should feel calm and airy, not sparse. Each panel has one clear cluster: identity in the hero, saving and details in the panel.
- Vertical rhythm inside the panel: kicker → 11 px → title → 22 px → save button → 11 px → note → 32 px → details heading → rows → auto space → footer.
- Row height 64–68 px. Labels sit 2 px above values. Icons are 42 px tiles, 20 px glyphs.
- No element touches the shell edge. Minimum inner padding is 22 px on mobile and 32 px on tablet.
- Hero text column maxes at 460 px so the name never runs under the arc decoration.

## Type hierarchy

1. **Name** — Instrument Serif, largest item on the screen, one line on most phones, balanced wrap on long names.
2. **Panel title / QR headline** — Instrument Serif, second largest.
3. **Save button label** — Manrope 700, 16.5 px.
4. **Role** — Manrope 600, 16 px, cream.
5. **Values** — Manrope 600, 15 px, ink.
6. **Labels** — Manrope 700, 11–11.5 px uppercase with tracking.
7. **Supporting copy** — Manrope 400–500, 12.5–13.5 px, muted.

Never use serif for labels, helper text or buttons. Never use all-caps for values.

## Elevation

- **Canvas:** flat with two soft radial washes. No pattern or image needed.
- **Shell (desktop):** large ambient shadow below, very soft contact shadow close in. No hard border.
- **Mobile:** no shell shadow; the hero's rounded bottom edge separates it from the paper panel.
- **Save button / primary button:** solid amber with ink text, an inner top highlight and a soft asphalt shadow. The icon tile is asphalt with an amber icon.
- **QR poster:** strongest shadow on the page; it should feel like a physical print proof on the desk.
- **Inputs:** 1 px inset shadow at rest; tape focus halo, not a drop shadow.
- **Toast:** deep asphalt pill with a long soft shadow so it floats above content.

Do not mix elevation with thick borders. Borders are reserved for inputs, secondary buttons, poster frame, QR frame and separators.

## Corner radii

- Outer shell 36 px → poster 30 px → avatar 24 px → save button 20 px → QR frame 20 px → inputs/icon tiles 14 px → brand mark 10 px → pills fully round.
- Nested corners step down by at least 6 px so they feel concentric.
- Avatars are rounded squares, not circles. This keeps the card stationery-like and lets the initials breathe.

## Motion

| Moment | Motion | Duration / easing |
|---|---|---|
| Page enter | Shell: opacity 0→1, 14 px rise, scale .992→1. QR poster: same. QR panel delays 80 ms. | 650–700 ms `cubic-bezier(.22,1,.36,1)` |
| Save hover | 2 px lift, shadow deepens, icon tile rotates -4° and scales 1.04, arrow slides 2 px. | 200–250 ms ease-out |
| Save press | Scale .99, no lift. | 180 ms |
| Save busy | Arrow icon swaps to loader and spins. Label/hint update in place. | 900 ms linear spin |
| Row hover | Surface tint fades in, icon tile flips to asphalt/tape, arrow shifts +2/-2 px. | 180 ms ease |
| Focus | Ring appears instantly; no scale or bounce. | — |
| QR update | QR swaps in place; no flip or morph. Toast slides up 16 px. | 200 ms |
| Reduced motion | All animation/transition durations become 0.01 ms, one iteration. | — |

Micro-interactions should be noticed only after the second use. Nothing loops, bounces or draws attention away from the save button.

## Responsive behavior

| Width | Card | QR studio |
|---|---|---|
| 320–360 px | Compact mobile; arrow hidden; name 46–50 px | One column; tighter button padding |
| 361–880 px | Stacked hero + panel | One column, poster max 420 px |
| 881–980 px | Two columns with tighter padding, save arrow hidden | Two columns if space allows; layout uses >880 query for two columns, so QR stacks until 881 px |
| 981–1440 px | Full two-column shell, max 1060 px | Full two-column layout, max 1120 px |
| >1440 px | Shell stays 1060 px, centered | Layout stays 1120 px, centered |

The QR studio switches to two columns at 881 px. At 900 px the columns are tight, so the gap shrinks through `clamp()` and the poster keeps its 320 px minimum.

## Print layout

- A6 portrait, 6 mm margins; one poster per page.
- Controls, top bar and toast are removed; page background becomes white.
- Poster: 100% width, 6 mm padding, 4 mm radius, hairline border, no shadow, no enter animation.
- QR frame: 72 mm square, centered, 3.5 mm white padding; the built-in 4-module quiet zone stays intact.
- Caption stack: brand line → QR → name → role → instruction pill → short URL.
- Avoid breaking the poster across pages (`break-inside: avoid`).

## Layout QA checklist

- [ ] Save button is fully visible at 375×812 without scrolling.
- [ ] No horizontal scroll from 320 px to 1440 px.
- [ ] Page height at 1440×900 fits without a scrollbar on the card and QR studio.
- [ ] Long email and URL wrap, not clip.
- [ ] Missing optional data leaves no gap or dangling separator.
- [ ] Printed poster keeps the full quiet zone and fits on one A6 page.

## Phone card: one screen

On phones (880 px wide or less, or 500 px tall or less) the whole card fits one screen with no scrolling. This replaces the earlier stacked phone layout.

- The hero takes about the top third: avatar beside the name, then role and tagline.
- Below it: the save button, the contact rows (which stretch to fill the screen), and the social buttons at the bottom.
- Social buttons come from `social` in `app/card-data.js`. One to three links show icon and name; four or more show icons only. With none filled in, the row is hidden.
- Section titles and the details header are hidden visually but kept for screen readers. The eyebrow, save note and footer are removed. Location shows once, as a contact row.
- Contact values are 18 px and the save label is 20 px. On its side, the card splits into two columns.
- The shell uses `min-height`, so it scrolls instead of clipping on very small screens (such as 320x480) or with enlarged text.

### Desktop-site mode on phones

With "Desktop site" on, a phone browser ignores the viewport tag and lays the page out 980 px wide or more, so the phone media query does not match. `app/phone.js` detects a tall, narrow touch screen that reports a wide page, turns on `app/phone.css`, and enlarges the page to fill the screen. This covers the card and the QR page.
