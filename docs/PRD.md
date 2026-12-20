# Bcards — product requirements document

## 1. Overview

- **Product name:** Bcards
- **Elevator pitch:** A QR code that opens a polished digital business card and saves the owner's contact details to a phone in one tap.
- **Problem statement:** When someone meets the card owner, they need to know who the person is and save their contact quickly. Paper cards get lost, and link pages make visitors type details by hand.

## 2. Goals and non-goals

**Goals**

- A first-time visitor can understand the card in under 10 seconds.
- A visitor can save the owner to contacts with one tap and no typing.
- The owner can update all card data in one file and make the page and contact file match with one command.
- The owner can create a scannable QR code and a print-ready poster for the public card URL.

**Non-goals**

- Sharing the card from the page (post-MVP).
- Accounts, login, multi-card management, an admin editor or a database.
- Analytics and tracking in the MVP.
- NFC, wallet passes, vCard photos or custom QR art.

## 3. Target users and personas

**Maya, the card owner.** A designer who meets clients at events and cafés. She wants a link she can put on a QR code or send in chat. She is comfortable editing one JavaScript object and running one command, but does not want to manage a server.

**Sam, the visitor.** Meets Maya, scans the QR code, looks at the card for a few seconds, and wants the contact in their phone before locking the screen. Sam may be on an iPhone or an Android phone, on mobile data, with one hand.

## 4. User stories and primary flows

| ID | User story | INVEST check |
|---|---|---|
| US-001 | As a visitor, I want to scan a QR code and see who the card owner is and what they do, so I can place them. | Independent, small, testable |
| US-002 | As a visitor, I want to save the owner's contact details to my phone with one tap, so I do not have to type anything. | Valuable, small, testable |
| US-003 | As a visitor, I want to email, call or open the owner's website from the card, so I can reach out right away. | Independent, testable |
| US-004 | As the owner, I want to edit my details in one place and regenerate the contact file, so the page and save button never disagree. | Valuable, testable |
| US-005 | As the owner, I want a QR code for the public card link and a printable poster, so I can put the card on paper or a badge. | Valuable, testable |
| US-006 | As a visitor using a small phone or keyboard, I want clear controls, readable text and visible focus, so I can use the card without help. | Testable |

**Primary flows**

- **F-001 Scan → view → save (US-001, US-002):** scan QR → card loads → tap Save to contacts → contact preview or file → add contact.
- **F-002 View → reach out (US-003):** card loads → tap Email, Phone, Website or LinkedIn.
- **F-003 Edit → sync (US-004):** edit `card-data.js` → `npm run sync` → page shows new data → `contact.vcf` has the same data.
- **F-004 Publish → QR → print (US-005):** deploy `app/` → set `siteUrl` → `npm run sync` → open `/qr.html` → download PNG/SVG or print poster → scan the proof.

## 5. Scope

**MVP (v1)**

| # | Surface | Job | FRs |
|---|---|---|---|
| 1 | Card page (`/`) | Show identity and make saving or reaching out obvious | FR-001, FR-002, FR-003, FR-004, FR-008, FR-009 |
| 2 | Contact file (`/contact.vcf`) | Carry the owner's details into the phone's Contacts app | FR-002, FR-005 |
| 3 | QR studio (`/qr.html`) | Turn the public card URL into a QR for print or download | FR-006, FR-007, FR-008 |
| 4 | Sync script (`scripts/build-card.mjs`) | Keep the contact file and optional QR file in step with the data | FR-005 |

**Post-MVP**

- **Share this card:** a button that sends the card link or a mini QR to another person. This is the planned step two.
- Multiple cards, an admin editor, vCard photo embedding, analytics, custom QR styles, dark theme.

## 6. Functional requirements

| ID | Requirement | Priority | Story | Metric |
|---|---|---|---|---|
| FR-001 | The card page must render name, role, company, tagline and location from `app/card-data.js`, with the name as the single `h1`. | Must | US-001 | M-04, M-06 |
| FR-002 | The primary action must be a link to `contact.vcf` with `type="text/vcard"`, no `download` attribute, and must produce a valid vCard 3.0 file with `N`, `FN`, `ORG`, `TITLE`, `TEL`, `EMAIL`, `URL` and a `NOTE` containing tagline, location and optional LinkedIn. | Must | US-002 | M-01, M-04 |
| FR-003 | Email, phone, website and optional LinkedIn must be direct links (`mailto:`, `tel:`, `https:`) with external links opening in a new tab. Location is not a link. | Must | US-003 | M-03 |
| FR-004 | Empty optional fields (LinkedIn, tagline, location, company, phone, photo) must be hidden. If no contact rows remain, the card must show a plain empty-state message. A photo that fails to load must fall back to initials. | Must | US-001, US-006 | M-04, M-06 |
| FR-005 | Editing `app/card-data.js` and running `npm run sync` must rewrite `app/contact.vcf` with CRLF endings, 75-octet line folding that does not split UTF-8 characters, and escaped vCard special characters. When `siteUrl` is valid, sync must also write `app/qr.svg`. | Must | US-004 | M-04 |
| FR-006 | The QR studio must build a QR code from `siteUrl`, or from the current browser address when `siteUrl` is blank. It must let the owner enter a public link, rebuild the code, download a 1600 px-class PNG and a vector SVG, and print an A6 poster with only the poster visible. | Must | US-005 | M-02, M-05 |
| FR-007 | The QR studio must reject blank, malformed, spaced, non-http(s) and single-label host links with a clear inline error, and must show a warning when the link is local (`localhost`, `127.x`, `10.x`, `172.16–31.x`, `192.168.x`, `169.254.x`, `.local`, `file:`). | Must | US-005 | M-05, M-06 |
| FR-008 | Interactive states must be visible: busy state on the save button, invalid and success states on the URL form, disabled-by-guard export actions with no QR, and an error panel if card data is missing. | Should | US-002, US-006 | M-06 |
| FR-009 | The card and QR studio must be `noindex`. The public card must not link to the QR studio. No analytics, cookies or third-party runtime requests may be added. | Must | US-001 | M-06 |

## 7. Non-functional requirements

| ID | Area | Requirement |
|---|---|---|
| NFR-001 | Performance | Card page critical path under 250 KB uncompressed (excluding optional photo), no render-blocking third-party requests, LCP under 1.5 s at p75 on a 4G profile. Fonts use `font-display: swap`; key fonts are preloaded. |
| NFR-002 | Privacy and security | No secrets or API keys. No cookies, analytics or third-party calls at runtime. All card content is inserted with `textContent`. Unsafe URL schemes such as `javascript:` and `data:` are rejected. The page is safe to host as static files. |
| NFR-003 | Accessibility | WCAG 2.2 AA contrast for text and controls, visible `:focus-visible` outlines, 44 px minimum target height, semantic landmarks and headings, labelled form field, live status messages, reduced-motion support. |
| NFR-004 | Compatibility | iOS Safari 16+, Android Chrome 110+, current Chrome, Edge, Firefox and Safari. Layout works from 320 px to 1440 px wide. |
| NFR-005 | Maintainability | Zero npm dependencies. Node 18+ only for sync and local serving. All personal data lives in `app/card-data.js`. Shared vCard and URL rules live in `app/card-core.js`. |
| NFR-006 | Portability | `app/` can be deployed to any static host under a domain root or subpath. All page URLs are relative. The local server sets `text/vcard; charset=utf-8`; other hosts must configure that header. |

## 8. Acceptance criteria

**AC-001 Card renders from data (FR-001)**
- Given `card-data.js` has a name, role, company, tagline and location,
- When the card page loads,
- Then the `h1` shows the name, the role and company appear in one line area, and the browser title is `{name} — {role}`.

**AC-002 Save to contacts (FR-002)**
- Given a visitor taps **Save to contacts**,
- When the browser requests `contact.vcf`,
- Then the response is status 200 with `Content-Type: text/vcard; charset=utf-8`, and the file unfolds to a valid vCard 3.0 containing `FN`, `N`, `ORG`, `TITLE`, `TEL`, `EMAIL`, `URL` and `NOTE`.
- And the button shows a busy label until the page is shown again.

**AC-003 Reach out (FR-003)**
- Given email, phone and website are present,
- When the visitor taps each row,
- Then the browser is asked to open `mailto:`, `tel:` and the website URL in that order.
- And external links include `rel="noopener noreferrer"`.

**AC-004 Missing optional data (FR-004)**
- Given a `social` link, `company` or `tagline` is blank,
- When the card renders,
- Then the related row or text is hidden without leaving an empty separator.
- Given all contact fields are blank, then one calm empty-state sentence is shown instead of an empty list.

**AC-005 Sync (FR-005)**
- Given the owner edits `card-data.js`,
- When they run `npm run sync`,
- Then `contact.vcf` is rewritten with the new data and CRLF endings,
- And every physical line is 75 bytes or fewer,
- And a long non-ASCII tagline folds without breaking a character.

**AC-006 QR studio (FR-006, FR-007)**
- Given `siteUrl` is blank and the page is served at `http://127.0.0.1:4173/qr.html`,
- When the QR studio loads,
- Then a QR for `http://127.0.0.1:4173/` is shown with a local-address warning (the same warning applies to private LAN addresses).
- Given the owner enters `not a url`,
- When they submit,
- Then the QR is cleared and the inline error says "Enter a web address with no spaces."
- Given the owner enters `your-domain.com/card`,
- When they submit,
- Then the field shows `https://your-domain.com/card`, the QR is rebuilt, and a success note appears.
- When they press **Download PNG** or **Download SVG**, a file is created and a toast confirms it.

**AC-007 Print poster (FR-006)**
- Given a valid QR is displayed,
- When the owner presses **Print poster**,
- Then the browser print dialog opens with only the poster visible, on one A6 portrait page.

**AC-008 No data (FR-008)**
- Given `window.CARD` is missing or has no name,
- When the card page loads,
- Then the save block and detail list are hidden and an alert panel offers the contact file link.

## 9. Success metrics

**North star:** contact saves per 100 card opens (M-01).

| ID | Metric | Baseline | Target | Timeframe | How it is measured |
|---|---|---|---|---|---|
| M-01 | Contact save rate: requests for `/contact.vcf` divided by requests for `/` | 0 (pre-launch) | 40 or more per 100 opens | First 60 days after launch | Host request logs. Redirected vCard requests count. No client analytics. |
| M-02 | Scan-to-load success: live page opens that return 200 | 0 | 99% or higher | First 30 days | Host logs for `/` status 200, plus the printed-proof scan checklist. |
| M-03 | Unassisted reach-out: pilot visitors who tap a contact link or save without help | 0 | 5 of 5 | Within 2 weeks of publish | Observed 5-person pilot. Post-MVP: optional privacy-friendly event count. |
| M-04 | Data accuracy: fields matching between page and `contact.vcf` after each edit | Not measured | 100% across 3 test edits | Before launch | Run sync and inspect/serve the `.vcf`; scripted comparison. |
| M-05 | Printed QR scan success at 72 mm poster size | 0 | 5 of 5 scans open the live card | Before the first print run | Scan the printed proof with at least two phones on different platforms. |
| M-06 | Accessibility and load health | Not measured | Lighthouse accessibility 95+, LCP under 1.5 s at p75 mobile, zero console errors | Before launch and after each content change | Lighthouse and Chrome device throttling; host logs for p75. |

## 10. Dependencies and constraints

- **Host:** static HTTPS host that can serve `.vcf` as `text/vcard; charset=utf-8`. Netlify or Cloudflare Pages can use an included `_headers` file. GitHub Pages cannot set custom headers.
- **Runtime:** browser with JavaScript on for dynamic rendering. Without JavaScript, the static sample content and contact link remain, and a note is shown.
- **Owner machine:** Node 18+ for `npm run sync` and the local server.
- **Libraries:** vendored qrcode-generator 1.4.4 (MIT); local WOFF2 fonts (OFL). No npm packages.
- **Assets:** a real portrait photo is optional and not supplied.

## 11. Assumptions and open questions

**Assumptions**

- One owner and one card. The owner can edit a JavaScript object and run a terminal command.
- The card will be public at an HTTPS address; the QR will be generated from that public address.
- The owner wants a single brand look that matches felani.am (asphalt hero, concrete paper, amber accent). It follows the system light/dark setting, with no theme switcher.
- A direct vCard link is the most reliable no-app save path when the server sends the correct MIME type.

**Open questions for the owner**

1. What are the real name, role, company, tagline and location?
2. Which email, phone, website and LinkedIn should be public?
3. Is there a portrait photo to use instead of initials?
4. What public URL will the card live at, so the QR can be generated and printed?
5. Is a share button still the next priority after the MVP? The current architecture can add one without changing the data file.

## 12. Risks and mitigations

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| Phone does not show the contact preview from the `.vcf` link | Visitor cannot save in one tap | Medium | Send `text/vcard`; omit `download`; test on real iOS and Android before printing; document host header setup. |
| In-app browser blocks downloads | Visitor in social apps cannot save | Medium | Add a short "open in browser" note if pilot testing shows this; keep a copyable email/phone as fallback. |
| QR encodes a local address | Printed code fails for other phones | High if printed before publishing | QR studio warns on local hosts; README lists publish-then-print steps; scan every printed proof. |
| `contact.vcf` is stale after data edits | Saved contact differs from page | Medium | `npm start` syncs first; README and card comments repeat the sync step; QA includes a data-change test. |
| Public data is copied or indexed | Unwanted exposure | Low | The card is public by design; `noindex` is set; no analytics or cookies; owner controls what is in `card-data.js`. |
| Font or script missing on the host | Broken layout or dead save button | Low | All assets are local and relative; no CDN; static file list in README. |
| QR helper is public on the deployed site | Anyone can generate QR codes for arbitrary links on that page | Low | Helper is unlinked and `noindex`; README says to remove `qr.html` and `qr.js` from production if not wanted. |

## 13. Release plan and milestones

| Milestone | Deliverable | Status |
|---|---|---|
| M0 Setup | Project folders, README, scripts, package.json | Done |
| M1 Brief and PRD | `docs/design-brief.md`, `docs/PRD.md` | Done |
| M2 Lo-fi | ASCII mobile and desktop frames for card and QR studio | Done |
| M3 Mid-fi | Tokens, components, screen specs, framed overview | Done |
| M4 Hi-fi | Theme, color roles, gallery, layout, accessibility, mobile frames | Done |
| M5 Prototype | `app/` card, vCard sync, QR studio, local server | Done, desktop and mobile Chromium checked |
| M6 Owner content | Real details, optional photo, public URL | Blocked on owner input |
| M7 Pilot | Publish, scan printed proof, 5-person save test on iOS and Android | Not started |
| M8 Launch | Print cards with the verified QR, share the URL | Not started |
| M9 Post-MVP | Share-this-card flow | Planned step two |
