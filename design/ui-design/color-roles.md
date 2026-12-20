# Color roles

Every color has one job. If a new element needs a color, use the role below or add a documented role. Do not use lime for body text. Do not use success green for decoration.

## Brand and surfaces

| Token | Value | One job | Where it appears | Contrast notes |
|---|---|---|---|---|
| `pine-950` | `#0B241E` | Text and icons on lime | Save icon, avatar initials, lime button text | 13.1:1 on lime |
| `pine-900` | `#102D25` | Deepest surface | Toast, primary button stop, topbar mark | Cream on it > 13:1 |
| `pine-800` | `#143A30` | Primary brand surface | Hero base, icon tiles, instruction pill, brand mark | Cream 12.3:1; hero-muted approx 7.8:1 |
| `pine-700` | `#1C4A3E` | Inline accent on light | Panel kicker line, eyebrow dot on light, secondary hover border | Decorative; not body text |
| `lime` | `#D7F26B` | Brand accent fill and dark-surface highlight | Eyebrow dot, avatar tile, save icon tile, separator, poster top strip, instruction dot, tip icon tile | With pine-950 13.1:1. Never small text on paper. |
| `lime-soft` | `#E9F9B8` | Soft accent wash | Optional backgrounds in future share flow | Same rule as lime |
| `canvas` | `#EEE8DC` | Desktop backdrop | Card page body, QR page base | Ink 13.5:1; muted-strong 6.4:1 |
| `paper` | `#F6F1E7` | Content surface | Card panel, mobile page, docs | Ink 14.5:1 |
| `paper-deep` | `#EBE5D8` | Secondary surface | Optional cards, table header | Ink 12.6:1 |
| `surface` | `#FFFDF8` | Raised light object | QR poster, inputs, secondary buttons, detail hover | Ink 16.0:1 |
| `cream` | `#FFFDF8` | Primary text on dark | Hero name, button labels | 12.3:1 on pine-800 |
| `hero-muted` | `rgba(255,253,248,.76)` | Secondary text on dark | Hero greeting, role company, tagline, location, eyebrow | Approx 7.8:1 on pine-800 |

## Text roles

| Token | Value | One job | Where | Contrast |
|---|---|---|---|---|
| `ink` | `#15231E` | Primary text on light | Headings, row values, field text, active labels | 14.5:1 on paper; 16.0:1 on surface |
| `muted-strong` | `#46564E` | Section labels and leads | Kicker, details heading, QR lead, helper bold | 6.9:1 on paper; 6.4:1 on canvas |
| `muted` | `#586860` | Supporting text | Save note, row labels, count, footer, poster URL, helper | 5.2:1 on paper; 5.8:1 on surface |
| `#62716A` | `#62716A` | Placeholder text only | QR URL input placeholder | 5.05:1 on surface |
| `hero-muted` | see above | Supporting text on hero | Greeting, tagline, location, company | 7.8:1 approx |
| `line` | `rgba(21,58,48,.11)` | Dividers between rows | Detail list, tip divider | Non-text |
| `line-strong` | `rgba(21,58,48,.20)` | Stronger dividers, borders | Details header, input border, secondary button | Non-text; meets 3:1 against paper for control boundaries |

On the save button, the small hint uses `rgba(255,253,248,.70)` over the pine gradient. Approximate blended value on `#143A30` is 6.8:1. The hint is never the only label; the strong label sits above it.

## Semantic status colors

| Token | Value | One job | Where | Contrast |
|---|---|---|---|---|
| `focus` | `#1F6F5C` | Keyboard focus ring | All light-surface controls | 5.4:1 on paper, 5.9:1 on canvas; ring is 3 px with 3 px offset |
| `danger` | `#A63D2A` | Error text, invalid border | Inline URL error, error panel text/link, invalid input border | 5.4:1 on `danger-bg`; 6.4:1 on paper |
| `danger-bg` | `#FBEAE5` | Error surface | Error panel | With danger 5.4:1 |
| `warning-ink` | `#5B4510` | Warning text | Local-address note, noscript note | 8.3:1 on warning-bg |
| `warning-bg` | `#FFF3D4` | Warning surface | Local-address note, noscript note | With warning-ink 8.3:1 |
| `success-ink` | `#15543F` | Success text | QR-ready note | 7.6:1 on success-bg |
| `success-bg` | `#E2F2E9` | Success surface | QR-ready note | With success-ink 7.6:1 |

## QR-specific color rule

The QR code itself is always **pure black `#000000` on pure white `#FFFFFF`** in every export and in print, regardless of the brand palette. Pine would likely scan, but pure black gives the widest scanner support. The poster around it carries the brand color.

## Decorative colors

| Element | Value | Rule |
|---|---|---|
| Hero arc rings | `rgba(255,253,248,.10)` / `.03` / `.02` | Never carry meaning |
| Hero watermark initials | `rgba(255,253,248,.05)` | `aria-hidden`, non-selectable, behind content |
| Hero bottom glow | `rgba(215,242,107,.14)` | Behind content |
| Detail row arrow | `#7C8D84` | Decorative; row text already communicates the link |
| Avatar ring | `rgba(11,36,30,.12)` | Inset hairline |

## Checked contrast pairs

Measured with relative-luminance contrast (WCAG 2.x):

| Pair | Ratio | AA normal text (4.5:1) | AA large text (3:1) |
|---|---|---|---|
| Cream `#FFFDF8` on pine-800 `#143A30` | 12.31 | Pass | Pass |
| Hero-muted blended on pine-800 | 7.80 | Pass | Pass |
| Ink `#15231E` on paper `#F6F1E7` | 14.45 | Pass | Pass |
| Muted `#586860` on paper | 5.23 | Pass | Pass |
| Muted-strong `#46564E` on paper | 6.91 | Pass | Pass |
| Muted `#586860` on surface | 5.80 | Pass | Pass |
| Ink on canvas `#EEE8DC` | 13.45 | Pass | Pass |
| Muted-strong on canvas | 6.43 | Pass | Pass |
| Lime `#D7F26B` vs pine-950 | 13.07 | Pass | Pass |
| Danger on danger-bg | 5.42 | Pass | Pass |
| Warning ink on warning-bg | 8.26 | Pass | Pass |
| Success ink on success-bg | 7.64 | Pass | Pass |
| Placeholder `#62716A` on surface | 5.05 | Pass | Pass |
| Focus `#1F6F5C` on paper | 5.35 | Pass (non-text 3:1) | Pass |
