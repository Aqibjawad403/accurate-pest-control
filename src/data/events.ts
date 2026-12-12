export const SITE_ORIGIN = "https://accuratepestcontrol.ae";

export type PestEvent = {
  slug: string;
  name: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  startDateTime: string;
  endDateTime: string;
  displayDate: string;
  displayTime: string;
  location: string;
  venueName: string;
  streetAddress: string;
  addressLocality: string;
  addressCountry: string;
  mapUrl: string;
  image: string;
  path: string;
  url: string;
};

export const events: PestEvent[] = [
  {
    slug: "big-5-global-2026",
    name: "Big 5 Global 2026",
    title: "Pest Control Exhibition at Big 5 Global 2026",
    description:
      "Meet us at Big 5 Global 2026 in Dubai for pest control solutions, services, and expert industry advice.",
    startDate: "2026-11-23",
    endDate: "2026-11-26",
    startDateTime: "2026-11-23T11:00:00+04:00",
    endDateTime: "2026-11-26T17:00:00+04:00",
    displayDate: "November 23 – 26, 2026",
    displayTime: "10:00 AM – 6:00 PM",
    location: "Dubai World Trade Centre, Dubai, UAE.",
    venueName: "Dubai World Trade Centre",
    streetAddress: "Sheikh Zayed Road",
    addressLocality: "Dubai",
    addressCountry: "AE",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+World+Trade+Centre",
    image: `${SITE_ORIGIN}/pest-control-exhibition-big-5-global-2026.webp`,
    path: "/events/big-5-global-2026",
    url: `${SITE_ORIGIN}/events/big-5-global-2026`,
  },
];

export function getEvent(slug: string) {
  return events.find((event) => event.slug === slug);
}

export const eventsListSeo = {
  title: "Accurate Pest Control Events in UAE: Talk To Experts",
  description:
    "See Accurate Pest Control events in UAE — training, expos and community work by a Dubai Municipality-approved (Group A) company. Meet our team in person.",
  canonical: `${SITE_ORIGIN}/events`,
  h1: "Pest Control Events in UAE",
  h2: "Upcoming Pest Control Events and Exhibitions in UAE",
  intro:
    "Stay updated on our upcoming pest management events in UAE: training sessions, industry exhibitions, and awareness campaigns showcasing pest control solutions for safer spaces.",
};

export const big5EventSeo = {
  title: "Accurate Pest Control Exhibition at Big 5 Global 2026 Dubai",
  description:
    "Meet us at Big 5 Global 2026, Dubai World Trade Centre, 23–26 Nov 2026. Hall 4, Stall 4A200. Accurate Pest Control Services LLC's pest control exhibition",
  canonical: `${SITE_ORIGIN}/events/big-5-global-2026`,
  h1: "Pest Control Exhibition at Big 5 Global 2026",
};

export function eventsBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_ORIGIN}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Events",
        item: `${SITE_ORIGIN}/events`,
      },
    ],
  };
}

export function eventsItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: event.name,
        url: event.url,
      },
    })),
  };
}

export function eventDetailBreadcrumbSchema(event: PestEvent) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_ORIGIN}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Events",
        item: `${SITE_ORIGIN}/events`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: event.name,
        item: event.url,
      },
    ],
  };
}

export function eventSchema(event: PestEvent, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description,
    image: event.image,
    url: event.url,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    startDate: event.startDateTime,
    endDate: event.endDateTime,
    location: {
      "@type": "Place",
      name: event.venueName,
      hasMap: event.mapUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.streetAddress,
        addressLocality: event.addressLocality,
        addressCountry: event.addressCountry,
      },
    },
    offers: {
      "@type": "Offer",
      url: event.url,
      price: "0",
      priceCurrency: "AED",
      availability: "https://schema.org/InStock",
    },
    organizer: {
      "@type": "Organization",
      name: "dmg events",
      url: "https://www.big5global.com/",
    },
  };
}
