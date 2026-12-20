# Color roles

Every color has one job. If a new element needs a color, use the role below or add a documented role. Do not use tape for body text. Do not use success green for decoration.

## Brand and surfaces

| Token | Value | One job | Where it appears | Contrast notes |
|---|---|---|---|---|
| `asphalt-950` | `#15171A` | Text and icons on tape | Save icon, avatar initials, tape button text | 9.6:1 on tape |
| `asphalt-900` | `#15171A` | Deepest surface | Toast, primary button stop, topbar mark | Cream on it > 13:1 |
| `asphalt-800` | `#1F2224` | Primary brand surface | Hero base, icon tiles, instruction pill, brand mark | Cream 14.5:1; hero-muted approx 8.6:1 |
| `asphalt-700` | `#3A3D3E` | Inline accent on light | Panel kicker line, eyebrow dot on light, secondary hover border | Decorative; not body text |
| `tape` | `#F0B323` | Brand accent fill and dark-surface highlight | Eyebrow dot, avatar tile, save icon tile, separator, poster top strip, instruction dot, tip icon tile | With asphalt-950 9.6:1. Never small text on paper. |
| `tape-soft` | `#FBE7B5` | Soft accent wash | Optional backgrounds in future share flow | Same rule as tape |
| `canvas` | `#E6E6E1` | Desktop backdrop | Card page body, QR page base | Ink 14.3:1; muted-strong 7.1:1 |
| `paper` | `#F7F7F3` | Content surface | Card panel, mobile page, docs | Ink 16.7:1 |
| `paper-deep` | `#DEDED8` | Secondary surface | Optional cards, table header | Ink 12.6:1 |
| `surface` | `#FCFCFA` | Raised light object | QR poster, inputs, secondary buttons, detail hover | Ink 16.0:1 |
| `cream` | `#FCFCFA` | Primary text on dark | Hero name, button labels | 14.5:1 on asphalt-800 |
| `hero-muted` | `rgba(247,247,243,.76)` | Secondary text on dark | Hero greeting, role company, tagline, location, eyebrow | Approx 8.6:1 on asphalt-800 |

## Text roles

| Token | Value | One job | Where | Contrast |
|---|---|---|---|---|
| `ink` | `#15171A` | Primary text on light | Headings, row values, field text, active labels | 16.7:1 on paper; 16.0:1 on surface |
| `muted-strong` | `#474B4A` | Section labels and leads | Kicker, details heading, QR lead, helper bold | 8.2:1 on paper; 7.1:1 on canvas |
| `muted` | `#5b5f5e` | Supporting text | Save note, row labels, count, footer, poster URL, helper | 6.0:1 on paper; 5.8:1 on surface |
| `#646867` | `#646867` | Placeholder text only | QR URL input placeholder | 5.50:1 on surface |
| `hero-muted` | see above | Supporting text on hero | Greeting, tagline, location, company | 8.6:1 approx |
| `line` | `rgba(21,23,26,.11)` | Dividers between rows | Detail list, tip divider | Non-text |
| `line-strong` | `rgba(21,23,26,.20)` | Stronger dividers, borders | Details header, input border, secondary button | Non-text; meets 3:1 against paper for control boundaries |

The save button and QR primary button are solid amber `tape` with `asphalt-950` text (9.6:1), like the felani.am buttons. The small hint uses `rgba(21,23,26,.80)`, about 6.3:1. The icon tile is reversed: amber icon on `asphalt-950`.

## Semantic status colors

| Token | Value | One job | Where | Contrast |
|---|---|---|---|---|
| `focus` | `#15171A` | Keyboard focus ring | All light-surface controls | 16.7:1 on paper, 14.3:1 on canvas; ring is 3 px with 3 px offset |
| `danger` | `#A63D2A` | Error text, invalid border | Inline URL error, error panel text/link, invalid input border | 5.4:1 on `danger-bg`; 6.4:1 on paper |
| `danger-bg` | `#FBEAE5` | Error surface | Error panel | With danger 5.4:1 |
| `warning-ink` | `#7A4700` | Warning text | Local-address note, noscript note | 6.8:1 on warning-bg |
| `warning-bg` | `#FBF0D5` | Warning surface | Local-address note, noscript note | With warning-ink 6.8:1 |
| `success-ink` | `#266B43` | Success text | QR-ready note | 5.4:1 on success-bg |
| `success-bg` | `#E2EEE5` | Success surface | QR-ready note | With success-ink 5.4:1 |

## QR-specific color rule

The QR code itself is always **pure black `#000000` on pure white `#FFFFFF`** in every export and in print, regardless of the brand palette. Asphalt would likely scan, but pure black gives the widest scanner support. The poster around it carries the brand color.

## Decorative colors

| Element | Value | Rule |
|---|---|---|
| Hero arc rings | `rgba(247,247,243,.10)` / `.03` / `.02` | Never carry meaning |
| Hero watermark initials | `rgba(247,247,243,.05)` | `aria-hidden`, non-selectable, behind content |
| Hero bottom glow | `rgba(240,179,35,.14)` | Behind content |
| Detail row arrow | `#80847F` | Decorative; row text already communicates the link |
| Avatar ring | `rgba(21,23,26,.12)` | Inset hairline |

## Checked contrast pairs

Measured with relative-luminance contrast (WCAG 2.x):

| Pair | Ratio | AA normal text (4.5:1) | AA large text (3:1) |
|---|---|---|---|
| Cream `#FCFCFA` on asphalt-800 `#1F2224` | 14.48 | Pass | Pass |
| Hero-muted blended on asphalt-800 | 8.58 | Pass | Pass |
| Ink `#15171A` on paper `#F7F7F3` | 16.72 | Pass | Pass |
| Muted `#5b5f5e` on paper | 6.03 | Pass | Pass |
| Muted-strong `#474B4A` on paper | 8.24 | Pass | Pass |
| Muted `#5b5f5e` on surface | 5.80 | Pass | Pass |
| Ink on canvas `#E6E6E1` | 14.34 | Pass | Pass |
| Muted-strong on canvas | 7.07 | Pass | Pass |
| Tape `#F0B323` vs asphalt-950 | 9.56 | Pass | Pass |
| Danger on danger-bg | 5.42 | Pass | Pass |
| Warning ink on warning-bg | 6.79 | Pass | Pass |
| Success ink on success-bg | 5.39 | Pass | Pass |
| Placeholder `#646867` on surface | 5.50 | Pass | Pass |
| Focus `#15171A` on paper | 16.72 | Pass (non-text 3:1) | Pass |

## Source palette

These colors come from [felani.am](https://felani.am/): ink `#15171A`, concrete `#E6E6E1`, paper `#F7F7F3`, muted `#5B5F5E` and amber tape `#F0B323`. If the site palette changes, change it here too.

## Dark mode

The card follows the visitor's system setting, as felani.am does. The hero is dark in both modes and the QR poster stays light in both. The dark values live in one `prefers-color-scheme: dark` block in `app/styles.css`, limited to `screen` so print is always light.

| Pair (dark) | Ratio |
|---|---|
| Ink `#ECECE6` on paper `#1B1E1B` | 14.19 |
| Muted `#A3A7A0` on paper | 6.88 |
| Muted-strong `#BCC0B8` on canvas `#121412` | 10.02 |
| Danger `#F0A08F` on `#38201B` | 7.28 |
| Warning `#F3CF8A` on `#35290F` | 9.56 |
| Success `#8FD9AD` on `#19301F` | 8.56 |
| Focus `#F0B323` on paper | 8.96 |
