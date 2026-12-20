# Hi-fi theme

**Theme:** one fixed look — a deep pine hero on warm paper, with lime used only as a brand accent. There is no light/dark toggle. The body is always light; the hero is the dark surface. This keeps the card recognizable when someone sees it again.

**Brand color:** `#143A30` (pine-800). **Accent:** `#D7F26B` (lime). **Seed contrast:** lime is never used for small text on light surfaces; it is a fill, dot, separator, or icon tile on dark.

## CSS custom properties

These are the live values in `app/styles.css`.

```css
:root {
  --pine-950: #0b241e;
  --pine-900: #102d25;
  --pine-800: #143a30;
  --pine-700: #1c4a3e;
  --ink: #15231e;
  --muted: #586860;
  --muted-strong: #46564e;
  --paper: #f6f1e7;
  --paper-deep: #ebe5d8;
  --canvas: #eee8dc;
  --surface: #fffdf8;
  --cream: #fffdf8;
  --hero-muted: rgba(255, 253, 248, 0.76);
  --lime: #d7f26b;
  --lime-soft: #e9f9b8;
  --line: rgba(21, 58, 48, 0.11);
  --line-strong: rgba(21, 58, 48, 0.2);
  --focus: #1f6f5c;
  --danger: #a63d2a;
  --danger-bg: #fbeae5;
  --warning-ink: #5b4510;
  --warning-bg: #fff3d4;
  --success-ink: #15543f;
  --success-bg: #e2f2e9;

  --font-display: 'Instrument Serif', Georgia, 'Times New Roman', serif;
  --font-body: 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;

  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 30px;
  --radius-2xl: 36px;

  --shadow-card: 0 40px 80px -36px rgba(11, 36, 30, 0.45), 0 12px 24px -16px rgba(11, 36, 30, 0.25);
  --shadow-poster: 0 36px 70px -34px rgba(11, 36, 30, 0.42), 0 8px 20px -12px rgba(11, 36, 30, 0.2);
  --shadow-button: 0 16px 30px -14px rgba(11, 36, 30, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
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
  --color-pine-950: #0b241e;
  --color-pine-900: #102d25;
  --color-pine-800: #143a30;
  --color-pine-700: #1c4a3e;
  --color-ink: #15231e;
  --color-muted: #586860;
  --color-muted-strong: #46564e;
  --color-paper: #f6f1e7;
  --color-canvas: #eee8dc;
  --color-surface: #fffdf8;
  --color-lime: #d7f26b;
  --color-focus: #1f6f5c;
  --font-display: "Instrument Serif", Georgia, serif;
  --font-sans: "Manrope", system-ui, sans-serif;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 30px;
  --radius-2xl: 36px;
  --shadow-card: 0 40px 80px -36px rgb(11 36 30 / 0.45), 0 12px 24px -16px rgb(11 36 30 / 0.25);
  --shadow-poster: 0 36px 70px -34px rgb(11 36 30 / 0.42), 0 8px 20px -12px rgb(11 36 30 / 0.2);
}
```

Example usage: `class="rounded-2xl bg-paper font-sans text-ink shadow-card"` or `class="rounded-xl bg-lime text-pine-950"`. shadcn tokens map as: `--background: var(--paper)`, `--foreground: var(--ink)`, `--card: var(--surface)`, `--primary: var(--pine-800)`, `--primary-foreground: var(--cream)`, `--secondary: var(--paper-deep)`, `--muted-foreground: var(--muted)`, `--accent: var(--lime)`, `--destructive: var(--danger)`, `--border: var(--line)`, `--input: var(--line-strong)`, `--ring: var(--focus)`.

## Gradient recipes

```css
/* Hero */
background:
  radial-gradient(120% 95% at 100% 0%, rgba(215, 242, 107, 0.2) 0%, transparent 55%),
  linear-gradient(155deg, #184036 0%, #123329 48%, #0c251f 100%);

/* Save button and QR primary button */
background: linear-gradient(140deg, #1a463a 0%, #12352b 58%, #0d2921 100%);

/* Desktop canvas */
background:
  radial-gradient(900px 600px at 8% 8%, rgba(215, 242, 107, 0.2), transparent 60%),
  radial-gradient(900px 700px at 92% 92%, rgba(23, 60, 50, 0.12), transparent 65%),
  #eee8dc;
```

## Print tokens

- Page: A6 portrait, 6 mm margin, white background.
- Poster: 4 mm radius, 6 mm padding, 1 px `#D7D1C4` border, no shadow.
- QR frame: 72 mm wide, 3.5 mm padding, 3 mm radius. QR modules black on white, 4-module quiet zone.
- Type: name 22 pt serif, role 9.5 pt, instruction pill 8 pt, URL 7.5 pt.
- `print-color-adjust: exact` so the pine pill and lime accents print as designed.

## Applying the theme

1. Copy the `:root` block into `app/styles.css` (already present).
2. Copy the six `@font-face` rules and keep the font files in `app/assets/fonts/`.
3. Use semantic tokens, never raw hex values in components.
4. Keep lime as a fill or icon color. For text on paper, use `pine-700` or `ink`.
5. For a Tailwind port, paste the `@theme inline` block and move the same component classes to utilities or `class-variance-authority` variants.
