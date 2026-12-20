# Mid-fi components

## Inventory

| Component | Status | Notes |
|---|---|---|
| Button | Used | `save-button` on the card; `.btn` primary/secondary on QR studio |
| Input | Used | Public card link field |
| Card | Used | Desktop shell, QR poster, generic gallery card |
| Toast | Used | `status-toast` on QR studio; save button uses its own label |
| Tabs | Gallery only | Future settings / share panel |
| Table | Gallery only | Future scan or save log |
| Dialog | Gallery only | Future share sheet and print help |
| Select | Gallery only | Future phone type or vCard options |
| Checkbox | Gallery only | Future include-photo or include-location toggles |
| Sheet | Not needed | One accent flow; no secondary panel |
| Pagination | Not needed | No lists |
| Navbar | Light custom | QR top bar only; public card has no navigation |
| Sidebar | Not needed | No app chrome |

The gallery in `design/ui-design/component-gallery.html` renders the library-only controls so the system is ready for the post-MVP share flow.

## Button

**Anatomy:** optional leading icon (18–23 px) → label → optional trailing arrow tile (save button only).

**Variants**

- `save-button`: full-width, 74–78 px tall, solid amber fill, asphalt icon tile with amber icon, ink text, two-line label + hint, round arrow tile.
- `btn--primary`: 52 px tall, dark gradient, cream label, optional icon.
- `btn--secondary`: 52 px tall, surface background, 1.5 px `line-strong` border, ink label.

**States**

| State | Visual |
|---|---|
| Default | Resting shadow; radius 20 px (save) or 14 px (qr). |
| Hover | Save lifts 2 px, arrow slides 2 px, icon tile rotates -4°; QR primary lifts 2 px; secondary lifts 1 px and border turns asphalt-700. |
| Focus-visible | 3 px `#15171A` ring, 3 px offset. Never removed. |
| Active | Save scales to 0.99 and drops 0–2 px. |
| Busy | Save reads "Opening contact…", hint changes to the "Add contact" instruction, arrow icon becomes a spinner, pointer events off. Resets after 3.2 s or `pageshow`. |
| Disabled | Not used. Export actions stay enabled and guard with a toast + focus to the URL field. |
| Error | No button-level error; form and error panel handle it. |

**Props / config:** label, hint, icon, href (`contact.vcf`), `type="text/vcard"`. No `download` attribute.

**Keyboard:** native link or button; Enter/Space activates. Focus order on the card: skip link → Save → rows.

## Input (public card link)

**Anatomy:** uppercase label → 52 px field → helper text → optional inline error.

**States**

| State | Visual |
|---|---|
| Default | Surface background, 1.5 px border, placeholder `#646867`. |
| Hover | Border darkens to 38% asphalt. |
| Focus | Border asphalt-800 plus 4 px soft tape halo. |
| Invalid | `aria-invalid="true"`, danger border, error text below with `role="alert"`. |
| Filled | Value shown as normalized URL after submit. |
| Disabled | Not used. |

**Behavior:** submit via Update or Enter. Accepts bare domains and adds `https://`. Rejects spaces, single-label hosts, non-http(s) schemes and malformed names. Help text stays visible.

## Card

**Variants:** desktop shell (two columns, 36 px radius), QR poster (30 px radius, top brand strip), gallery card (20 px radius). **States:** default, enter animation, print variant (poster only), error variant (card page hides action areas and shows alert). No hover on the container itself.

## Toast

Fixed bottom center, dark asphalt pill, cream 13 px text, `role="status"` + `aria-live="polite"`. Shows for 2.8 s. One toast at a time; a new message resets the timer. Messages: "QR updated…", "PNG downloaded…", "SVG downloaded…", "Add a valid card link first.", "Could not create the PNG…".

## Detail row

**Anatomy:** 42 px icon tile → label (uppercase 11 px) + value (15 px, wraps) → optional trailing arrow.

**States:** link default, link hover (surface tint, icon tile flips to asphalt/tape, arrow shifts up-right), focus-visible ring, static (location, no arrow), external (up-right arrow, new tab), empty list (single sentence).

**Keyboard:** each linked row is one tab stop. `aria-label` reads "Email: value" so the label is not lost in the value alone.

## Eyebrow / section label

Small dot or 22 px line + uppercase tracked text. Dark-surface version uses tape dot and cream 76%; light version uses asphalt dot and muted-strong text.

## QR poster and frame

Poster: tape/asphalt top strip, brand line, square white frame, serif name, role line, dark instruction pill, small URL. Frame: 14 px padding, 20 px radius, border line, SVG scaled to width. Empty state: dashed border, centered sentence, min-height 260 px. Print: poster only, A6 portrait, frame fixed at 72 mm.

## QR status note

Amber warning or pale green success block, 17 px icon + 12.5 px semibold text, radius 13 px, margin-top 16 px. Uses `role="status"`. Hidden when empty or invalid.

## Light top bar (QR studio)

Brand mark (32 px rounded square with tape card glyph) + "bcards" + "Preview card" back link with left arrow. 44 px minimum height. Focus ring on both links.

## Focus order summary

- **Card:** skip link → Save to contacts → each linked detail row → footer (not focusable).
- **QR studio:** brand → Preview card → Public card link → Update → Download PNG → Download SVG → Print poster.
- **Error panel:** Download contact file link is the only focusable item.
