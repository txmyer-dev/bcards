# Hi-fi theme

**Theme:** the felani.am palette: an asphalt hero on pale concrete paper, with amber tape as the one accent and the fill for primary buttons. Light and dark follow the system setting; there is no manual toggle. The hero is dark in both. Dark values are listed in `color-roles.md`.

**Brand color:** `#1F2224` (asphalt-800). **Accent:** `#F0B323` (tape). **Seed contrast:** tape is never used for small text on light surfaces; it is a fill, dot, separator, or icon color on dark.

## CSS custom properties

These are the live values in `app/styles.css`.

```css
:root {
  --asphalt-950: #15171a;
  --asphalt-900: #15171a;
  --asphalt-800: #1f2224;
  --asphalt-700: #3a3d3e;
  --ink: #15171a;
  --muted: #5b5f5e;
  --muted-strong: #474b4a;
  --paper: #f7f7f3;
  --paper-deep: #deded8;
  --canvas: #e6e6e1;
  --surface: #fcfcfa;
  --cream: #fcfcfa;
  --hero-muted: rgba(247, 247, 243, 0.76);
  --tape: #f0b323;
  --tape-soft: #fbe7b5;
  --line: rgba(21, 23, 26, 0.11);
  --line-strong: rgba(21, 23, 26, 0.2);
  --focus: #15171a;
  --danger: #a63d2a;
  --danger-bg: #fbeae5;
  --warning-ink: #7a4700;
  --warning-bg: #fbf0d5;
  --success-ink: #266b43;
  --success-bg: #e2eee5;

  --font-display: 'Instrument Serif', Georgia, 'Times New Roman', serif;
  --font-body: 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 30px;
  --radius-2xl: 36px;

  --shadow-card: 0 40px 80px -36px rgba(21, 23, 26, 0.45), 0 12px 24px -16px rgba(21, 23, 26, 0.25);
  --shadow-poster: 0 36px 70px -34px rgba(21, 23, 26, 0.42), 0 8px 20px -12px rgba(21, 23, 26, 0.2);
  --shadow-button: 0 16px 30px -14px rgba(21, 23, 26, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

## Fonts

| Family | Weight | Style | File | Use |
|---|---|---|---|---|
| Instrument Serif | 400 | normal | `app/assets/fonts/instrument-serif-latin-400-normal.woff2` | Name, panel title, QR headline, poster name, initials |
| Instrument Serif | 400 | italic | `app/assets/fonts/instrument-serif-latin-400-italic.woff2` | Available; not used on screen |
| Manrope | 400 | normal | `app/assets/fonts/manrope-latin-400-normal.woff2` | Body, helper copy, input values |
| Manrope | 500 | normal | `app/assets/fonts/manrope-latin-500-normal.woff2` | Small hints, company, footer |
| Manrope | 600 | normal | `app/assets/fonts/manrope-latin-600-normal.woff2` | Role, row values, notes |
| Manrope | 700 | normal | `app/assets/fonts/manrope-latin-700-normal.woff2` | Labels, buttons, tags |

All use `font-display: swap`. Instrument Serif 400 and Manrope 400 are preloaded on both pages.

## Tailwind v4 mapping

No Tailwind build is used in this project. If the prototype moves to a Next.js + Tailwind v4 stack, the same names port directly:

```css
@import "tailwindcss";

@theme inline {
  --color-asphalt-950: #15171a;
  --color-asphalt-900: #15171a;
  --color-asphalt-800: #1f2224;
  --color-asphalt-700: #3a3d3e;
  --color-ink: #15171a;
  --color-muted: #5b5f5e;
  --color-muted-strong: #474b4a;
  --color-paper: #f7f7f3;
  --color-canvas: #e6e6e1;
  --color-surface: #fcfcfa;
  --color-tape: #f0b323;
  --color-focus: #15171a;
  --font-display: "Instrument Serif", Georgia, serif;
  --font-sans: "Manrope", system-ui, sans-serif;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 30px;
  --radius-2xl: 36px;
  --shadow-card: 0 40px 80px -36px rgb(21 23 26 / 0.45), 0 12px 24px -16px rgb(21 23 26 / 0.25);
  --shadow-poster: 0 36px 70px -34px rgb(21 23 26 / 0.42), 0 8px 20px -12px rgb(21 23 26 / 0.2);
}
```

Example usage: `class="rounded-2xl bg-paper font-sans text-ink shadow-card"` or `class="rounded-xl bg-tape text-asphalt-950"`. shadcn tokens map as: `--background: var(--paper)`, `--foreground: var(--ink)`, `--card: var(--surface)`, `--primary: var(--asphalt-800)`, `--primary-foreground: var(--cream)`, `--secondary: var(--paper-deep)`, `--muted-foreground: var(--muted)`, `--accent: var(--tape)`, `--destructive: var(--danger)`, `--border: var(--line)`, `--input: var(--line-strong)`, `--ring: var(--focus)`.

## Gradient recipes

```css
/* Hero */
background:
  radial-gradient(120% 95% at 100% 0%, rgba(240, 179, 35, 0.2) 0%, transparent 55%),
  linear-gradient(155deg, #24282a 0%, #15171a 55%, #101214 100%);

/* Save button and QR primary button */
background: var(--tape);

/* Desktop canvas */
background:
  radial-gradient(900px 600px at 8% 8%, rgba(240, 179, 35, 0.2), transparent 60%),
  radial-gradient(900px 700px at 92% 92%, rgba(21, 23, 26, 0.12), transparent 65%),
  #e6e6e1;
```

## Print tokens

- Page: A6 portrait, 6 mm margin, white background.
- Poster: 4 mm radius, 6 mm padding, 1 px `#C4C5BE` border, no shadow.
- QR frame: 72 mm wide, 3.5 mm padding, 3 mm radius. QR modules black on white, 4-module quiet zone.
- Type: name 22 pt serif, role 9.5 pt, instruction pill 8 pt, URL 7.5 pt.
- `print-color-adjust: exact` so the asphalt pill and tape accents print as designed.

## Applying the theme

1. Copy the `:root` block into `app/styles.css` (already present).
2. Copy the six `@font-face` rules and keep the font files in `app/assets/fonts/`.
3. Use semantic tokens, never raw hex values in components.
4. Keep tape as a fill or icon color. For text on paper, use `asphalt-700` or `ink`.
5. For a Tailwind port, paste the `@theme inline` block and move the same component classes to utilities or `class-variance-authority` variants.
