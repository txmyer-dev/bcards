# Bcards — design brief

## One line

A digital business card that opens from a QR code and saves the owner's contact details to a phone in one tap.

## Who it is for

**Card owner:** one person who meets people in person and wants a fast way to hand over contact details without carrying paper cards or asking someone to type a number.

**Card visitor:** a person who scans a QR code at a meeting, event or counter, wants to know who the owner is, and wants to save the contact before the conversation moves on.

## Problem

Paper cards get lost and do not carry a clickable phone, email or website. Link-in-bio pages show information but still make the visitor type details into their phone. A good digital card should answer two questions in seconds: **Who is this?** and **How do I save them?**

## Core flow

1. Visitor scans the owner's QR code with a phone camera.
2. The card page opens on a phone or desktop.
3. Visitor sees name, role, company, a short line and contact rows.
4. Visitor taps **Save to contacts**. The contact file opens or downloads.
5. Visitor adds the contact, or taps email, phone or website to reach out.

The owner's flow: edit one data file, run one sync command, publish `app/`, then generate or print the QR code from a helper page.

## The 60-second test

A visitor who has never seen the card must be able to:

- say who the owner is and what they do within **10 seconds**;
- find the save button without scrolling on a 375×812 phone;
- add the contact in **under 30 seconds** with no typing.

Every screen must pass this test. Anything that does not help a visitor save the contact or reach out is out of scope.

## MVP scope

- One card page with a dark hero panel and a light action panel.
- One primary action: **Save to contacts**.
- Direct contact rows: email, phone, website, optional LinkedIn, location.
- One QR studio page that creates a QR from the public card link, with PNG, SVG and A6 print output.
- Clear states: busy, empty optional fields, invalid QR link, local-address warning, missing data.

## Out of scope for the MVP

- Sharing the card to another person from the page (planned step two).
- Accounts, login, a database, an admin editor or multiple cards.
- Analytics, cookies or tracking scripts.
- NFC, wallet passes, vCard photos, animated QR codes, custom QR styling.

## Constraints

- Static files only. No build step and no runtime third-party requests.
- Deploy from `app/` to any HTTPS static host.
- Edit personal data in one place: `app/card-data.js`.
- Save button must be a real link to a vCard file so phones can hand it to the Contacts app.
- WCAG AA contrast, visible focus, 44 px minimum targets, reduced-motion support.
- New identity data was not supplied at build time, so the card ships with sample data and one clearly marked edit point.

## Success

- Visitor saves the contact without help in a 5-person pilot.
- QR opens the live card from a printed A4/A6 proof.
- Page and contact file stay in sync after an edit.
- Card page stays under about 250 KB and loads in under 1.5 s on a typical phone connection.

## Open inputs from the owner

The following must be supplied before public use: real name, role, company, tagline, email, phone, website, optional LinkedIn and photo, plus the final public URL for the QR code. These are the only blockers to launching a real card.
