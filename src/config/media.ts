export type ImageMedia = {
  id: string;
  kind: "image";
  src: string;
  width: number;
  height: number;
  altKey: string;
  recommendedSize: string;
  format: string;
  stockSearchTerms: readonly string[];
  available: boolean;
  note?: string;
};

export type VideoMedia = {
  id: string;
  kind: "video";
  sources: {
    mp4: string;
    webm: string;
  };
  mobileSources: {
    mp4: string;
    webm: string;
  };
  posterId: string;
  width: number;
  height: number;
  altKey: string;
  recommendedSize: string;
  format: string;
  stockSearchTerms: readonly string[];
  available: boolean;
  note?: string;
};

export const media = {
  logos: {
    header: {
      id: "logo.header",
      kind: "image",
      src: "/images/pryvo-logo-header.png",
      width: 4116,
      height: 894,
      altKey: "brand",
      recommendedSize: "Supplied asset, kept unchanged",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
    footer: {
      id: "logo.footer",
      kind: "image",
      src: "/images/pryvo-logo-footer.png",
      width: 2995,
      height: 2072,
      altKey: "brand",
      recommendedSize: "Supplied asset, kept unchanged",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
    favicon: {
      id: "logo.favicon",
      kind: "image",
      src: "/images/pryvo-logistics-favicon.png",
      width: 4801,
      height: 4801,
      altKey: "brand",
      recommendedSize: "Supplied asset, kept unchanged",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
  },
  hero: {
    poster: {
      id: "hero.poster",
      kind: "image",
      src: "/media/hero/pryvo-hero-poster.avif",
      width: 1920,
      height: 1080,
      altKey: "media.heroPoster",
      recommendedSize: "1920x1080, AVIF with WebP fallback, under 180KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Lagos bus passengers",
        "Nigerian commuters street",
        "dispatch rider Nigeria",
        "Nigerian market parcel delivery",
      ],
      available: false,
    },
    video: {
      id: "hero.video",
      kind: "video",
      sources: {
        mp4: "/media/hero/pryvo-hero-desktop.mp4",
        webm: "/media/hero/pryvo-hero-desktop.webm",
      },
      mobileSources: {
        mp4: "/media/hero/pryvo-hero-mobile.mp4",
        webm: "/media/hero/pryvo-hero-mobile.webm",
      },
      posterId: "hero.poster",
      width: 1920,
      height: 1080,
      altKey: "media.heroPoster",
      recommendedSize: "1920x1080, 8 to 12 seconds, no audio, under 4MB desktop and 1.5MB mobile",
      format: "MP4 (H.264) and WebM (VP9)",
      stockSearchTerms: [
        "Nigeria transport b roll",
        "Lagos traffic footage",
        "Nigerian delivery rider footage",
        "Nigerian bus station footage",
      ],
      available: false,
    },
  },
  home: {
    emptySeats: {
      id: "home.emptySeats",
      kind: "image",
      src: "/media/home/pryvo-empty-seats.avif",
      width: 1200,
      height: 900,
      altKey: "media.homeEmptySeats",
      recommendedSize: "1200x900, AVIF with WebP fallback, under 140KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: ["Nigerian bus passenger window", "shared bus Nigeria", "Lagos commuter"],
      available: false,
    },
    operators: {
      id: "home.operators",
      kind: "image",
      src: "/media/home/pryvo-operators.avif",
      width: 1200,
      height: 900,
      altKey: "media.homeOperators",
      recommendedSize: "1200x900, AVIF with WebP fallback, under 140KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian truck driver",
        "Nigerian bus driver phone",
        "dispatch rider Nigeria",
      ],
      available: false,
    },
    businesses: {
      id: "home.businesses",
      kind: "image",
      src: "/media/home/pryvo-businesses.avif",
      width: 1200,
      height: 900,
      altKey: "media.homeBusinesses",
      recommendedSize: "1200x900, AVIF with WebP fallback, under 140KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian business owner parcels",
        "Nigerian market trader",
        "warehouse worker Nigeria",
      ],
      available: false,
    },
    safety: {
      id: "home.safety",
      kind: "image",
      src: "/media/home/pryvo-safety.avif",
      width: 1200,
      height: 900,
      altKey: "media.homeSafety",
      recommendedSize: "1200x900, AVIF with WebP fallback, under 140KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian woman using phone",
        "passenger phone Nigeria",
        "Nigerian family travel",
      ],
      available: false,
    },
  },
  pages: {
    travel: {
      id: "pages.travel",
      kind: "image",
      src: "/media/pages/pryvo-travel.avif",
      width: 1600,
      height: 1000,
      altKey: "media.travelHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: ["Lagos bus passengers", "Nigerian intercity bus", "Nigerian commuters"],
      available: false,
    },
    sendGoods: {
      id: "pages.sendGoods",
      kind: "image",
      src: "/media/pages/pryvo-send-goods.avif",
      width: 1600,
      height: 1000,
      altKey: "media.goodsHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian parcel delivery",
        "market trader parcel Nigeria",
        "courier Nigeria",
      ],
      available: false,
    },
    operators: {
      id: "pages.operators",
      kind: "image",
      src: "/media/pages/pryvo-operators.avif",
      width: 1600,
      height: 1000,
      altKey: "media.operatorsHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: ["Nigerian bus driver", "Nigerian truck owner", "dispatch rider Nigeria"],
      available: false,
    },
    businesses: {
      id: "pages.businesses",
      kind: "image",
      src: "/media/pages/pryvo-businesses.avif",
      width: 1600,
      height: 1000,
      altKey: "media.businessesHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian business team",
        "Nigerian warehouse",
        "corporate transport Nigeria",
      ],
      available: false,
    },
    safety: {
      id: "pages.safety",
      kind: "image",
      src: "/media/pages/pryvo-safety.avif",
      width: 1600,
      height: 1000,
      altKey: "media.safetyHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: [
        "Nigerian passenger phone",
        "safe journey Nigeria",
        "Nigerian family travel",
      ],
      available: false,
    },
    about: {
      id: "pages.about",
      kind: "image",
      src: "/media/pages/pryvo-about.avif",
      width: 1600,
      height: 1000,
      altKey: "media.aboutHero",
      recommendedSize: "1600x1000, AVIF with WebP fallback, under 160KB",
      format: "AVIF with WebP fallback",
      stockSearchTerms: ["Nigerian people city", "Nigerian market", "Nigeria street life"],
      available: false,
    },
  },
  og: {
    default: {
      id: "og.default",
      kind: "image",
      src: "/media/og/pryvo-og.png",
      width: 1200,
      height: 630,
      altKey: "media.ogDefault",
      recommendedSize: "1200x630, PNG or JPG, under 300KB",
      format: "PNG or JPG",
      stockSearchTerms: [],
      available: false,
      note: "Design a branded share card without invented product claims.",
    },
  },
} as const satisfies Record<string, Record<string, ImageMedia | VideoMedia>>;

export const heroPoster = media.hero.poster;
export const heroVideo = media.hero.video;
