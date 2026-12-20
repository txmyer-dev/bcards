/*
 * Your digital business card.
 *
 * Replace these sample details with your own, then run `npm run sync`.
 * The sync step rewrites contact.vcf from this file so the save button
 * and the page always match.
 *
 * The values below are sample data. The email and website use .example,
 * a reserved domain that cannot belong to a real site.
 */
window.CARD = {
  name: "Maya Chen",
  firstName: "Maya",
  lastName: "Chen",
  role: "Product Designer",
  company: "Studio North",
  tagline: "I turn messy product ideas into clear, useful experiences.",
  location: "Portland, OR",

  email: "maya@studionorth.example",
  phone: "+1 503 555 0142",
  website: "https://studionorth.example",

  // Optional. Leave blank to hide the row.
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"

  // Optional photo and monogram. Place the photo in app/assets/ first.
  // With no photo, the card shows your initials on a lime tile.
  photo: "", // e.g. "assets/maya.jpg"
  initials: "", // leave blank to use your first and last initial

  // Public address of the card page, used for the QR code.
  // Leave blank to use the address shown in the browser while testing.
  siteUrl: "" // e.g. "https://card.your-domain.com/"
};
