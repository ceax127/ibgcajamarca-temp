// Site-wide configuration. Edit these values to match the church's real details.

export const churchInfo = {
  name: "Iglesia Bíblica Gracia Cajamarca",
  shortName: "IBG Cajamarca",
  address: {
    es: "Av. Atahualpa 931 (frente a la UNC), Cajamarca, Perú",
    en: "Av. Atahualpa 931 (across from UNC), Cajamarca, Peru",
  },
  phone: "+51 940 007 521",
  email: "administracion@ibgcajamarca.org",
  facebookUrl: "https://www.facebook.com/IglesiaGraciaCajamarca",
  instagramUrl: "https://www.instagram.com/ibg_cajamarca",
  youtubeUrl: "https://www.youtube.com/@Ibgcajamarca9670",
  // Past-service ("uploads") videos have Content ID claims disabling
  // embedding (YouTube's own restriction), so that section links out here
  // instead of trying to embed them. Curated playlists aren't affected.
  youtubeStreamsUrl: "https://www.youtube.com/@Ibgcajamarca9670/streams",
  // Opens Google Maps with a route to the church (official URL format, no API key).
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-7.1655248,-78.4999980",
  googleMapsEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3582.3789313228212!2d-78.49999798591!3d-7.165524801680548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91b25bd5119e03a9%3A0xa2b8115eb4974e78!2sIglesia%20Gracia%20CAJAMARCA!5e1!3m2!1sen!2spe!4v1789600357134!5m2!1sen!2spe",
} as const;

// Bank details for online giving (Ofrendas/Giving page). Yape uses the
// church's own phone number above.
export const givingInfo = {
  bcpSoles: {
    accountNumber: "2452048594014",
    interbank: "00224500204859401490",
  },
  bcpDollars: {
    accountNumber: "2452048607155",
    interbank: "00224500204860715596",
  },
} as const;

// The Sermones page no longer talks to YouTube directly from the browser.
// Instead, a standalone Azure Function polls YouTube on a timer and caches
// the result; the frontend just fetches that cache. See functions/README.md
// for the channel ID / playlist / API key configuration (those live as
// environment variables for the build script and the Function App, not
// here, since this file only ships to the browser).
//
// VITE_SERMONS_API_URL should point at the deployed Function App, e.g.
// "https://ibg-cajamarca-sermons.azurewebsites.net/api/sermons". Falls back
// to a same-origin "/api/sermons" (useful if it's ever linked into Azure
// Static Web Apps as a "bring your own backend" on the Standard plan).
export const SERMONS_API_URL: string =
  import.meta.env.VITE_SERMONS_API_URL || "/api/sermons";

// How often the browser re-checks the sermons API for a live status change
// while the Sermones/Home page is open, in milliseconds.
export const SERMONS_POLL_INTERVAL_MS = 60_000;

// Google Ads conversions. The base Google tag is in index.html.
export const googleAds = {
  // Sent (by ConversionTracker) whenever a visitor lands on `path`. Change
  // `path` to count a different page as the conversion.
  pageView: {
    path: "/contacto",
    sendTo: "AW-18502717560/Mm0TCN_jjZcdEPig5PZE",
  },
  // Sent when a visitor clicks the "Cómo llegar" (get directions) button.
  directions: {
    sendTo: "AW-18502717560/73omCMLQv50dEPig5PZE",
  },
  // Sent after the contact form is delivered, with the visitor's email
  // (SHA-256 hashed in the browser) for enhanced conversions. Empty = off.
  formSubmit: {
    sendTo: "AW-18502717560/-FJcCPeq1sIdEPig5PZE" as string,
  },
} as const;

// Base URL of the same Function App (no trailing slash), derived from the
// sermons URL so the monthly-event flyer endpoints need no extra build secret.
export const API_BASE_URL: string = SERMONS_API_URL.replace(/\/sermons\/?$/, "");

// Contact form submissions go to this same Function App (functions/src/functions/sendContactMessage.ts),
// which sends the email via Azure Communication Services — see functions/README.md.
export const CONTACT_API_URL: string =
  import.meta.env.VITE_CONTACT_API_URL || "/api/contact";
