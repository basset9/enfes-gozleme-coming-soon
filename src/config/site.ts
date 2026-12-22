// Site-wide settings. Edit these without touching components.

/** The Enfes owner app (WordPress plugin) lives on this subdomain. */
export const OWNER_APP_URL = "https://app.enfes.com.au";

/**
 * Path of the owner app page that holds the quote form shortcode:
 * [ocb_quote_form brand="enfes"] (from the Enfes Catering Bookings plugin, v1.7.9-enfes).
 * Create that page in WordPress at this path.
 */
export const QUOTE_PATH = "/quote/";

/** Full link used by every "Get a quote" button. */
export const QUOTE_URL = `${OWNER_APP_URL}${QUOTE_PATH}`;

/**
 * Public events feed from the owner app. The plugin (v1.7.9-enfes) has no public events route yet,
 * so this stays empty and src/config/events.ts is used.
 * Leave empty to use src/config/events.ts only. Private events must never be in this feed.
 */
export const EVENTS_FEED_URL = "";

export const SITE = {
  name: "Enfes Gözleme",
  url: "https://enfes.com.au",
  title: "Enfes Gözleme | Hand-rolled Turkish gözleme in Adelaide",
  description:
    "Family recipe gözleme, dough rolled by hand and cooked fresh on the sac at Adelaide's festivals, markets and your events. Catering for 20 to 300+ guests. 100% halal.",
  phone: "0411 258 653",
  phoneHref: "tel:+61411258653",
  email: "admin@enfes.com.au",
  instagram: "https://www.instagram.com/enfesdelights/",
  instagramHandle: "@enfesdelights",
  facebook: "https://www.facebook.com/enfesdelights",
  /** Replace with the Google "write a review" link. */
  googleReviewUrl: "[GOOGLE REVIEW LINK]",
  privacyUrl: "/privacy",
  /** Placeholder until Mert confirms what address can go on the site. */
  address: {
    streetAddress: "[STREET ADDRESS]",
    addressLocality: "Adelaide",
    addressRegion: "SA",
    postalCode: "[POSTCODE]",
    addressCountry: "AU",
  },
  /**
   * Logo on a transparent background, from the owner app plugin's 225px logo. Light (cream)
   * for coral and dark sections, dark (Enfes red) for the cream navbar. Swap for an SVG
   * when Mert has one.
   */
  logo: "/enfes-logo-dark.png",
  logoLight: "/enfes-logo-light.png",
  ogImage: "/images/story-poster.jpg",
};
