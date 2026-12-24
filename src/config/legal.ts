// Catering terms, privacy policy and cookie policy for Enfes Delights (ABN 80 141 706 250), SA.
// Built from what the site, the quote form and Enfes's 2022 terms page already say.
// Text in [[double brackets]] is waiting on Enfes (Mert) and shows highlighted on the page.
// These pages are not legal advice: have a lawyer review them before relying on them.

export type LegalSection = {
  title: string;
  body?: string[];
  list?: string[];
  after?: string[];
};

export type LegalDoc = {
  title: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
};

const UPDATED = "24 December 2026";

export const TERMS: LegalDoc = {
  title: "Catering terms",
  updated: UPDATED,
  intro: [
    'These terms apply when you book Enfes Gözleme to cater your event. Enfes Gözleme is run by Enfes Delights (ABN 80 141 706 250) in South Australia. "We" and "us" means Enfes. "You" means the person who books.',
  ],
  sections: [
    {
      title: "Quotes and estimates",
      body: [
        "The price shown while you fill in our quote form is an estimate only. Your quote confirms the final price.",
        "A quote is valid for 3 days from when we send it. Every booking depends on us being free on your date.",
        "Catering starts at 20 guests.",
      ],
    },
    {
      title: "Prices",
      body: [
        "Prices include GST unless we say otherwise. Add-ons, travel and anything else your event needs are added on your quote.",
        "Staff are booked for at least 3 hours. Public holiday rates are quoted when you ask.",
        "[[Mert to confirm: our 2022 terms added a $50 chef fee for groups under 30 guests. The quote form no longer shows a chef fee. Keep it, change it or remove it?]]",
      ],
    },
    {
      title: "Deposit and payment",
      body: [
        "A [[30%]] deposit locks in your date. Your booking is confirmed only once we receive it.",
        "Pay the deposit by bank transfer within [[48 hours]] of accepting your quote, using your booking reference. The balance is due before your event. Anything extra agreed on the day is invoiced after the event.",
        "[[Mert to confirm: do you still take Mastercard, Visa and AMEX, and is there a card surcharge? Our 2022 terms said yes to both.]]",
      ],
    },
    {
      title: "Numbers, menu and dietary needs",
      body: [
        "Please confirm your final guest numbers, menu mix and dietary needs at least 7 days before your event. If numbers go down after that, the confirmed numbers are charged.",
        "Bookings with staff need at least a week's notice so we can roster them.",
      ],
    },
    {
      title: "Cancellations and changes",
      body: [
        "[[Mert to decide: the 2022 terms said the deposit is not refunded once paid, except when government restrictions stop the event. Please confirm, and say what happens if you change your date, if bad weather stops an outdoor event, and if we have to cancel.]]",
      ],
    },
    {
      title: "Allergies and food safety",
      body: [
        "We prepare all food to the food standards set by Food Standards Australia New Zealand. Our food licence number is [[48092]].",
        "Our kitchen and equipment handle nuts, egg, dairy, gluten and other common allergens. We take care to keep food separate, but we can't promise that any dish is free from them.",
        "Please tell us about every guest with a food allergy when you book. Guests with a serious allergy may bring their own food by arrangement with us.",
      ],
    },
    {
      title: "Food from elsewhere",
      body: [
        "Under our food safety program, we don't serve food alongside ours from other suppliers or from home, such as cakes or desserts, unless we agree first. Please mention it when you ask for a quote.",
      ],
    },
    {
      title: "Alcohol",
      body: ["We don't sell or serve alcohol."],
    },
    {
      title: "Your venue and equipment",
      body: [
        "Please make sure we can get to the spot we agreed at the agreed time, and that the phone number you gave us is switched on. [[Mert to confirm: what happens if we can't get access on the day?]]",
        "If we arrange hire equipment, it's listed on your quote. Damage or loss caused by you, your guests or the venue is charged after the event.",
        "[[Mert to confirm: how travel is worked out. The 2022 terms charged by distance from the Smithfield kitchen. The new site says the truck is based in Parafield Gardens.]]",
      ],
    },
    {
      title: "Menus and photos",
      body: [
        "Menus can change with the season and what our suppliers have. If an item isn't available, we may swap it for one of similar quality and will try to tell you first.",
        "Photos on our website and social media are styled and may not show exactly what you ordered.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "Nothing in these terms takes away the rights you have under the Australian Consumer Law.",
        "[[For a lawyer to review: what Enfes is and isn't responsible for, written so it stays within the Australian Consumer Law and the rules on unfair contract terms.]]",
      ],
    },
    {
      title: "Changes to these terms",
      body: [
        "We may update these terms. Your booking follows the version on this page on the day you accepted your quote.",
        "These terms are governed by the law of South Australia.",
      ],
    },
  ],
};

export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  updated: UPDATED,
  intro: [
    "Enfes Delights (ABN 80 141 706 250) runs Enfes Gözleme in South Australia. This policy explains, in plain words, what we collect, why, who sees it and how to change or remove it. We follow the Australian Privacy Principles in the Privacy Act 1988.",
  ],
  sections: [
    {
      title: "What we collect",
      list: [
        "Quote form: your name, mobile, email, the occasion, your event date and time, where it is, your guest numbers, the dishes and add-ons you pick, and anything you write in the notes.",
        "Unfinished quote forms: the form saves what you type as you go, so we can help if you get stuck. If you stop before sending, we may contact you once about it. Unfinished forms are deleted after [[30 days]].",
        "Follow the truck: your email address. We only add it after you tap the link in our confirmation email.",
        "Your booking page: changes or allergy details you add there.",
        "Anything you tell us by email, phone or message.",
      ],
    },
    {
      title: "Allergies and dietary needs",
      body: [
        "Allergy and dietary details can be health information. We only collect them when you give them to us, use them only to cater your event safely, and share them only with the staff working your event.",
      ],
    },
    {
      title: "How we use it",
      list: [
        "To reply to you, prepare your quote and run your event.",
        "To send booking emails, such as your quote, payment details, reminders and a request for a review after your event.",
        "To tell you where the truck will be next, if you follow us.",
      ],
      after: ["We don't sell your details or give them to anyone for their own marketing."],
    },
    {
      title: "Emails we send",
      body: [
        "Follow emails go only to people who asked for them and confirmed their address. Every one has an unsubscribe link, and one tap takes you off the list. Booking emails go only to the person who booked.",
      ],
    },
    {
      title: "Where it's kept and who can see it",
      body: [
        "Your details are kept in our booking system on our own website, and our emails are sent from it. Only the Enfes team can see them.",
        "The companies that host our website and send our emails store this data for us. [[Zine to confirm: the names of the web host and email service, and whether either keeps data outside Australia.]]",
        "We keep booking records for as long as we need them for your booking and our tax records. The Australian Taxation Office asks businesses to keep tax records for 5 years.",
      ],
    },
    {
      title: "Keeping it safe",
      body: [
        "We protect your details with passwords and secure connections, and only the Enfes team can open our booking system. If a data breach is likely to cause you serious harm, we'll tell you and the Office of the Australian Information Commissioner.",
      ],
    },
    {
      title: "Seeing, fixing or deleting your details",
      body: [
        "Email us at admin@enfes.com.au to see what we hold about you, to correct it, or to ask us to delete it. We'll reply within 30 days.",
      ],
    },
    {
      title: "Complaints",
      body: [
        "If you're unhappy with how we've handled your details, please email us first and we'll try to put it right. If you're still not happy, you can contact the Office of the Australian Information Commissioner at oaic.gov.au or on 1300 363 992.",
      ],
    },
    {
      title: "Other sites and cookies",
      body: [
        "Our links to Instagram, Facebook and Google reviews take you to those sites, which have their own privacy policies. Our cookie policy explains what this website stores in your browser.",
      ],
    },
  ],
};

export const COOKIES: LegalDoc = {
  title: "Cookie policy",
  updated: UPDATED,
  intro: [
    "Cookies and browser storage are small pieces of information a website keeps in your browser. This page lists what ours keeps and why.",
  ],
  sections: [
    {
      title: "No tracking or advertising cookies",
      body: [
        "This website doesn't use analytics, tracking or advertising cookies, and we don't follow you around the internet.",
        "[[Zine to check in a browser before publishing: that the live site sets no other cookies.]]",
      ],
    },
    {
      title: "The quote form",
      body: [
        "Our quote form comes from our booking system. While you fill it in, your browser keeps a short code called ocb_sid, so your progress isn't lost if the page reloads. It's cleared when you close the tab.",
        "Our booking system's host may also set a security cookie that keeps out spam bots. [[Zine to confirm its name.]]",
      ],
    },
    {
      title: "Fonts",
      body: [
        "Our fonts load from Google Fonts. To send them, Google receives your device's IP address, as any website you visit does.",
      ],
    },
    {
      title: "Other sites",
      body: [
        "When you follow a link to Instagram, Facebook or Google, those sites may set their own cookies under their own policies.",
      ],
    },
    {
      title: "Your choices",
      body: [
        "You can block or delete cookies in your browser's settings. The quote form needs browser storage to keep your progress, so it may not work fully with storage turned off.",
      ],
    },
  ],
};
