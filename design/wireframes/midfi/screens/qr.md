# Screen: QR studio (`/qr.html`)

**Job:** turn the public card link into a QR code the owner can download or print, and stop local or broken links from reaching print.

**FRs:** FR-006, FR-007, FR-008. **Stories:** US-005, US-006.

## Frame

**Mobile (≤880 px):** one column. Top bar 18 px sides. Poster first, max 420 px wide, centered, about 546 px tall at 390 px viewport. Controls follow below, starting around y=666 on a 390×844 screen. Page scrolls about 1,430 px. Action buttons: PNG full width, SVG and Print side by side (162 px each at 390 px).

**Desktop (>980 px):** max width 1120 px, centered. Two columns: 430 px poster + flexible panel up to 540 px, gap clamps 36–80 px. Both vertically centered. Top bar shares the 1120 px width. On 1440×900, poster sits at x=184, y≈130, 638 px tall; panel at x=694, y=104, 689 px tall. No scroll.

## Component instances

| Area | Component | Content / props |
|---|---|---|
| Top bar | Brand link | Mark + "bcards"; aria-label "Bcards home"; goes to card |
| Top bar | Back link | Left arrow + "Preview card"; goes to card |
| Poster | Brand line | Dot + "Digital business card" |
| Poster | QR frame | 14 px padding, 20 px radius, inline SVG QR, title "Scan to open {name}’s digital card" |
| Poster | Name / role | Serif name + `{role} · {company}` |
| Poster | Instruction pill | Lime dot + "Scan to save my contact" |
| Poster | URL text | Host + path without protocol or trailing slash |
| Panel | Eyebrow + h1 | "QR code" + "Put my card in their hands." |
| Panel | Lead | One sentence on print use and one-tap save |
| Panel | URL form | Label "Public card link", input, Update button, helper, inline error |
| Panel | Status note | Warning for local address; success for public address |
| Panel | Actions | Download PNG (primary, full width), Download SVG, Print poster |
| Panel | Tip | "Before you print: scan the code with your phone camera…" |
| Global | Toast | Bottom center, 2.8 s |

## State table

| State | Trigger | Result |
|---|---|---|
| Empty | No `siteUrl` and browser URL is not http(s) | Frame shows empty sentence; exports guard with toast and focus field. |
| Local | `siteUrl` blank on localhost, loopback, private LAN IP or `.local` | QR built; amber warning; exports allowed for proofing only. |
| Public ready | `siteUrl` valid, or user submits valid public URL | QR built; green ready note; display URL updated. |
| Invalid | Submit with spaces / bad host / bad scheme | Frame clears; field `aria-invalid`; red inline message specific to cause. |
| Updated | Valid submit | QR swaps in place; toast "QR updated…"; form is normalized (e.g. adds `https://`). |
| PNG busy | PNG click | Canvas rendered at 1600 px-class; toast on resolve; error toast on failure. |
| SVG downloaded | SVG click | 16 px cells + 64-unit quiet zone; toast. |
| Print | Print click | Browser print dialog; poster only on one A6 portrait page. |
| Typing | Input event | Clears current error styling; QR stays until submit. |

## Behavior details

- URL validation (`card-core.js`): trim → reject whitespace → add `https://` if no scheme → parse → require http/https → validate host labels, IPv4, `localhost` or `[::1]`.
- QR: `qrcode(0, 'M')`, byte mode, auto type number, error correction M. SVG display uses `cellSize 10`, `margin 40` (4 modules), scalable.
- PNG: white background, black modules, 4-module quiet zone, module count fits inside 1600 px (integer module size).
- Local detection: `localhost`, `::1`, `[::1]`, `.local`, `file:`, and private IPv4 ranges (`0.x`, `10.x`, `127.x`, `169.254.x`, `172.16–31.x`, `192.168.x`).
- Print: `@page A6 portrait`, 6 mm margin, hides top bar, panel, toast; poster gets a light border, no shadow; QR frame fixed at 72 mm; name 22 pt; role 9.5 pt; instruction 8 pt; URL 7.5 pt.

## Responsive behavior

- At ≤880 px: one column, poster max 420 px, panel max 520 px.
- At ≤360 px: button padding 8 px, gap 8 px, icons and labels stay on one line.
- Print ignores viewport styles for the poster and hides all controls.

## Accessibility notes

- `h1` is the QR headline; poster is a labelled region; generated SVG carries `role="img"` with a title.
- Input has a visible label, `aria-describedby` for helper + error, `inputmode="url"`, `autocomplete="url"`, `spellcheck="false"`.
- Status note uses `role="status"`; field error uses `role="alert"`; toast uses `role="status"` + `aria-live="polite"`.
- Focus visible on brand, back link, input, buttons; target height 52 px (buttons/input) and 44 px (links).
- Warning 8.3:1; success 7.6:1; danger 5.4:1; body text on canvas 6.4:1.
- No keyboard trap in print dialog; browser handles it.

## Related FRs

FR-006, FR-007, FR-008.
