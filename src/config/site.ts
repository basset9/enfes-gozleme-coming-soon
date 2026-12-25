// Site-wide settings. Edit these without touching components.

/**
 * Where the Enfes owner app (WordPress + the Enfes Catering Bookings plugin) lives.
 * Today that's the current WordPress site. When this new site takes over enfes.com.au and
 * WordPress moves to its own subdomain, change this one line (for example to https://app.enfes.com.au).
 */
export const OWNER_APP_URL = "https://www.enfes.com.au";

/** WordPress page that holds the quote form shortcode: [ocb_quote_form brand="enfes"]. */
export const QUOTE_PATH = "/get-a-quote/";

/** Full link used by every "Get a quote" button. Clicks open it in a popup (QuotePopup). */
export const QUOTE_URL = `${OWNER_APP_URL}${QUOTE_PATH}`;

/** The same page in the plugin's popup mode: only the form shows, no WordPress header or footer. */
/** Owner app endpoint that keeps email signups for "where we're parked next". */
export const FOLLOW_URL = `${OWNER_APP_URL}/wp-json/ocb/v1/follow`;
export const QUOTE_FRAME_URL = `${QUOTE_URL}?ocb_popup=1`;

/**
 * Public events feed from the owner app. The plugin (v1.7.9-enfes) has no public events route yet,
 * so this stays empty and src/config/events.ts is used.
 * Leave empty to use src/config/events.ts only. Private events must never be in this feed.
 */
export const EVENTS_FEED_URL = "";

export const SITE = {
  name: "Enfes Gözleme",
  /** Business name and ABN as shown in the footer of enfes.com.au. */
  legalName: "Enfes Delights",
  abn: "80 141 706 250",
  url: "https://enfes.com.au",
  title: "Enfes Gözleme | Hand-rolled Turkish gözleme in Adelaide",
  description:
    "Family recipe gözleme, dough rolled by hand and cooked fresh on the sac at Adelaide's festivals, markets and your events. Catering for 20 to 300+ guests. 100% halal.",
  phone: "0411 258 653",
  phoneHref: "tel:+61411258653",
  /** Emails are kept in parts and put together in the browser (SafeEmail), so bots can't harvest them. */
  emailDomain: "enfes.com.au",
  emailUser: "catering",
  businessEmailUser: "business",
  instagram: "https://www.instagram.com/enfesdelights/",
  instagramHandle: "@enfesdelights",
  facebook: "https://www.facebook.com/enfesdelights",
  /** Owner-supplied Google "write a review" link. */
  googleReviewUrl: "https://g.page/r/CYkUv5w0OsbFEAE/review",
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
  logoLight: "/enfes-logo-light.webp",
  /** Black (ink) logo for the navbar, sized small so the menu loads fast. */
  logoInk: "/enfes-logo-black.webp",
  ogImage: "/images/story-poster.jpg",
};
