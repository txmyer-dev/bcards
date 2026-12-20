# Mid-fi tokens

Foundations used by both screens. Values marked **live** are the custom properties in `app/styles.css`; Tailwind mappings show how the same tokens port to a Tailwind/shadcn project without renaming.

## Spacing

Base steps follow the repo scale. Layout steps extend it for section padding.

| Token | px | Tailwind | Used for |
|---|---|---|---|
| `space-0` | 0 | `0` | Reset |
| `space-1` | 2 | `0.5` | Hairline offsets |
| `space-2` | 4 | `1` | Icon-to-text micro gap |
| `space-3` | 6 | `1.5` | Eyebrow dot ring, small gaps |
| `space-4` | 8 | `2` | Inline gaps, label-to-value |
| `space-5` | 12 | `3` | Row gap, button grid gap |
| `space-6` | 16 | `4` | Panel title gap, row inner gap |
| `space-7` | 24 | `6` | Section spacing, mobile side padding |
| `space-8` | 32 | `8` | Details top margin, tablet padding |
| `layout-9` | 40 | `10` | Desktop page padding, card body padding |
| `layout-10` | 48 | `12` | Desktop card padding, button height |
| `layout-11` | 64 | `16` | Page bottom padding |

## Typography

Fonts: **Instrument Serif** (display, 400 normal + italic) and **Manrope** (body, 400/500/600/700). Both are vendored WOFF2 with `font-display: swap`.

| Token | Size / line-height | Weight | Tailwind | Use |
|---|---|---|---|---|
| `text-xs` | 11–12 px / 1.3 | 700 | `text-xs` | Eyebrows, row labels, footer, count |
| `text-sm` | 13–14 px / 1.5 | 500–600 | `text-sm` | Hints, notes, helper text, status notes |
| `text-base` | 15–16 px / 1.6 | 400–600 | `text-base` | Taglines, leads, field input, row values |
| `text-md` | 16.5–17 px / 1.35 | 600–700 | `text-lg` | Save button label, role line |
| `text-xl` | 22–28 px / 1.5 | 600 | `text-xl` | Poster role, mobile panel title |
| `text-2xl` | 34–39 px / 1.05 | 400 serif | `text-4xl` | Panel title, poster name |
| `display-sm` | 50–58 px / 0.93 | 400 serif | `text-5xl` | Mobile name, QR headline |
| `display-lg` | 64–78 px / 0.93 | 400 serif | `text-7xl` | Desktop name |
| `watermark` | 160–248 px / 1 | 400 serif | — | Decorative initials only, 5% opacity |

Rules: display headings use `letter-spacing: -0.025em`, `text-wrap: balance`, and `overflow-wrap: anywhere`. Uppercase labels use 0.10–0.18em tracking. Body copy never goes below 12.5 px.

## Color

| Token | Hex / value | Role | Tailwind / shadcn mapping |
|---|---|---|---|
| `asphalt-950` | `#15171A` | Deepest text on tape | `--primary-foreground` |
| `asphalt-900` | `#15171A` | Toast, deep button stop | `--primary` |
| `asphalt-800` | `#1F2224` | Hero base, button surface | `--primary` |
| `asphalt-700` | `#3A3D3E` | Inline accent, borders on light | `--ring` alt |
| `ink` | `#15171A` | Primary text on paper | `--foreground` |
| `muted` | `#5b5f5e` | Notes, hints, footer | `--muted-foreground` |
| `muted-strong` | `#474B4A` | Section labels, leads | `--secondary-foreground` |
| `paper` | `#F7F7F3` | Panel and mobile page background | `--background` |
| `canvas` | `#E6E6E1` | Desktop page backdrop | `--muted` |
| `surface` | `#FCFCFA` | Poster, inputs, secondary buttons | `--card` |
| `cream` | `#FCFCFA` | Text on dark | `--primary-foreground` |
| `tape` | `#F0B323` | Brand accent: icon tile, dots, separators | `--accent` |
| `hero-muted` | `rgba(247,247,243,.76)` | Secondary text on hero | `--muted-foreground` on dark |
| `line` | `rgba(21,23,26,.11)` | Row dividers | `--border` |
| `line-strong` | `rgba(21,23,26,.20)` | Section divider, input border | `--input` |
| `focus` | `#15171A` | Focus ring on light | `--ring` |
| `danger` / `danger-bg` | `#A63D2A` / `#FBEAE5` | Error text, error panel | `--destructive` |
| `warning-ink` / `warning-bg` | `#7A4700` / `#FBF0D5` | Local-address note | `--warning` pair |
| `success-ink` / `success-bg` | `#266B43` / `#E2EEE5` | Ready note | `--success` pair |

## Radius

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 10 px | Toast-safe links, brand mark, skip link |
| `radius-md` | 14 px | Inputs, row hover, icon tiles |
| `radius-lg` | 20 px | Save button, QR frame, poster inner |
| `radius-xl` | 30 px | QR poster |
| `radius-2xl` | 36 px | Desktop card shell |
| avatar | 21–24 px | Rounded-square portrait tile |
| pill | 999 px | Instruction pill, toast, status dots |

## Elevation

| Token | Value | Use |
|---|---|---|
| `shadow-sm` | `0 8px 20px -12px rgba(21,23,26,.20)` | Inputs, small lifts |
| `shadow-button` | `0 16px 30px -14px rgba(21,23,26,.55), inset 0 1px 0 rgba(255,255,255,.12)` | Save button, primary QR button |
| `shadow-poster` | `0 36px 70px -34px rgba(21,23,26,.42), 0 8px 20px -12px rgba(21,23,26,.20)` | QR poster |
| `shadow-card` | `0 40px 80px -36px rgba(21,23,26,.45), 0 12px 24px -16px rgba(21,23,26,.25)` | Desktop card shell |

## Motion

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 180 ms | Hover, focus, field border |
| `duration-base` | 240 ms | Button lift, arrow shift |
| `duration-enter` | 650–700 ms | Shell / poster / panel enter |
| `ease-out` | `cubic-bezier(.22,1,.36,1)` | All lifts and enters |
| `spin` | 900 ms linear | Save button busy icon |

All animation and transitions collapse to 0.01 ms under `prefers-reduced-motion: reduce`.

## Breakpoints and grid

| Breakpoint | Width | Layout |
|---|---|---|
| `sm` | ≤ 360 px | Compact mobile: hide save arrow, tighter padding |
| `mobile` | ≤ 880 px | Stacked card; one-column QR studio |
| `md` | 881–980 px | Two-column card with tighter padding, save arrow hidden |
| `lg` | > 980 px | Full two-column card and QR studio |
| max width | 1060 px card / 1120 px QR | Centered |

Mobile grid: 4 columns, 22 px side padding, 16 px gutter. Desktop: 12 columns inside the shell; card splits 1.06fr / 0.94fr; QR studio splits 430 px / 1fr.

## Z-index

`watermark -1` → `base 0` → `toast 60` → `skip link 100`.
