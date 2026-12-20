# Lo-fi legend

Shared symbols and layout rules for the Bcards ASCII wireframes.

## Symbols

| Symbol | Meaning |
|---|---|
| `+------+` | Container or card boundary |
| `[S1]` | Section label |
| `[Button: Label]` | Tappable button or link styled as a button |
| `[Input: ...]` | Text field |
| `(O)` | Avatar or initials tile |
| `[IMG:w×h]` | Image placeholder |
| `[*]` | Decorative icon |
| `[->]` | Row affordance (opens a link or screen) |
| `[!]` / `[x]` / `[ok]` | Error / warning / success state marker |
| `...` | Repeating content or optional hidden row |

## Layout rules

- **Mobile:** 4-column grid, 22 px side padding, 16 px gutter. One vertical stack. Primary action sits above the fold on a 375×812 screen.
- **Desktop:** 12-column grid inside a 1060 px shell. Hero takes about 6 columns; panel takes about 6. Shell is vertically centered on a warm canvas.
- **Spacing:** XS 4 px, S 8 px, M 16 px, L 24 px, XL 32 px, 2XL 48 px.
- **Hierarchy:** one `h1` (name), then primary CTA, then contact rows, then footer. Section labels are small uppercase.
- **Navigation:** the public card has no navigation bar. The QR studio has a top bar with the brand and one link back to the card.
- **Touch:** every control is at least 44 px tall; the save button is 74–78 px tall.

## State conventions

| State | Where it shows |
|---|---|
| Default | Initial render |
| Hover / focus | Save button, detail rows, QR buttons, input |
| Busy | Save button label changes to "Opening contact…" with a spinner icon |
| Empty | Optional fields hidden; one empty sentence if no detail rows |
| Error | Inline field error and cleared QR frame; alert panel if card data is missing |
| Success | QR ready note, toast after update or download |
| Warning | Local-address note when the QR encodes localhost or a LAN host |

## Screens

- `card-mobile.txt`, `card-desktop.txt`
- `qr-mobile.txt`, `qr-desktop.txt`
