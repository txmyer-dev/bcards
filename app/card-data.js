/*
 * Your digital business card.
 *
 * Edit these details, then run `npm run sync`.
 * The sync step rewrites contact.vcf from this file so the save button
 * and the page always match.
 */
window.CARD = {
  name: "Tony Myers",
  firstName: "Tony",
  lastName: "Myers",
  role: "Technical Architect",
  company: "felani.am",
  tagline: "I find what's holding a small business back, then design and build what fixes it.",
  location: "Philadelphia, PA",

  email: "info@felani.am",
  phone: "+1 267 377 2900",
  website: "https://felani.am",

  // Social links, shown as buttons at the bottom of the card in this order.
  // Paste the full profile address. Blank ones stay hidden.
  social: {
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
    instagram: "",
    facebook: "",
    youtube: "",
    tiktok: "",
    x: "",
    github: ""
  },

  // Optional photo and monogram. Place the photo in app/assets/ first.
  // With no photo, the card shows your initials on a tape tile.
  photo: "assets/tony.jpg",
  initials: "", // leave blank to use your first and last initial

  // Public address of the card page, used for the QR code.
  // Leave blank to use the address shown in the browser while testing.
  siteUrl: "https://card.felani.am/"
};
