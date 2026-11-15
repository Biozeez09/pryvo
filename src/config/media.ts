import brandGenerated from "./brand.generated.json";
import brandOverrides from "./brand.overrides.json";
import type { Locale } from "./locales";
import mediaGenerated from "./media.generated.json";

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
  bytes?: number;
  note?: string;
};

export type VideoMedia = {
  id: string;
  kind: "video";
  sources: {
    mp4: string;
    webm: string;
  };
  tabletSources: {
    mp4: string;
    webm: string;
  };
  portraitSources: {
    mp4: string;
    webm: string;
  };
  posterId: string;
  portraitPosterId: string;
  width: number;
  height: number;
  tabletWidth: number;
  tabletHeight: number;
  portraitWidth: number;
  portraitHeight: number;
  bytes: {
    mp4: number;
    webm: number;
  };
  tabletBytes: {
    mp4: number;
    webm: number;
  };
  portraitBytes: {
    mp4: number;
    webm: number;
  };
  altKey: string;
  ariaLabelKey: string;
  recommendedSize: string;
  format: string;
  stockSearchTerms: readonly string[];
  available: boolean;
  note?: string;
};

export type CaptionTrack = {
  locale: Locale;
  src: string;
  label: string;
  available: boolean;
};

export type AdvertMedia = {
  id: string;
  kind: "advert";
  type: "file" | "youtube";
  sources: {
    mp4: string;
    webm: string;
  };
  smallSources: {
    mp4: string;
    webm: string;
  };
  poster: ImageMedia;
  width: number;
  height: number;
  durationSeconds: number;
  hasAudio: boolean;
  youtubeId: string;
  captions: readonly CaptionTrack[];
  temporary: boolean;
  ariaLabelKey: string;
  note?: string;
};

export type MediaItem = ImageMedia | VideoMedia | AdvertMedia;

/* These queries match the generated landscape, tablet and portrait hero files. */
export const heroLandscapeQuery = "(orientation: landscape)";
export const heroTabletQuery = "(orientation: landscape) and (max-width: 1023px)";
export const heroPortraitQuery = "(orientation: portrait)";

const hero = mediaGenerated.hero;
const advert = mediaGenerated.advert;
const brand = {
  ...brandGenerated,
  logos: {
    ...brandGenerated.logos,
    ...(brandOverrides.logos as Partial<typeof brandGenerated.logos>),
  },
};
const icon192 = brand.icons.manifest[0];
const icon512 = brand.icons.manifest[1];
const iconVersion = brand.icons.favicon.version;

if (!icon192 || !icon512) {
  throw new Error("brand.generated.json must include 192px and 512px icons. Run npm run brand:optimize.");
}

if (!advert) {
  throw new Error("media.generated.json must include the advert outputs. Run npm run media:optimize -- --target=advert.");
}

function versioned(src: string) {
  return `${src}?v=${iconVersion}`;
}

export const media = {
  logos: {
    headerWhite: {
      id: "logo.headerWhite",
      kind: "image",
      src: brand.logos.headerWhite.src,
      width: brand.logos.headerWhite.width,
      height: brand.logos.headerWhite.height,
      bytes: brand.logos.headerWhite.bytes,
      altKey: "brand",
      recommendedSize: `${brand.logos.headerWhite.width}x${brand.logos.headerWhite.height}, 2x of the ${brand.logos.headerWhite.displayHeight}px display height, WebP`,
      format: "WebP with transparency",
      stockSearchTerms: [],
      available: true,
    },
    headerNavy: {
      id: "logo.headerNavy",
      kind: "image",
      src: brand.logos.headerNavy.src,
      width: brand.logos.headerNavy.width,
      height: brand.logos.headerNavy.height,
      bytes: brand.logos.headerNavy.bytes,
      altKey: "brand",
      recommendedSize: `${brand.logos.headerNavy.width}x${brand.logos.headerNavy.height}, 2x of the ${brand.logos.headerNavy.displayHeight}px display height, WebP`,
      format: "WebP with transparency",
      stockSearchTerms: [],
      available: true,
    },
    footerWhite: {
      id: "logo.footerWhite",
      kind: "image",
      src: brand.logos.footerWhite.src,
      width: brand.logos.footerWhite.width,
      height: brand.logos.footerWhite.height,
      bytes: brand.logos.footerWhite.bytes,
      altKey: "brand",
      recommendedSize: `${brand.logos.footerWhite.width}x${brand.logos.footerWhite.height}, 2x of the ${brand.logos.footerWhite.displayWidth}px display width, WebP`,
      format: "WebP with transparency",
      stockSearchTerms: [],
      available: true,
    },
    footerNavy: {
      id: "logo.footerNavy",
      kind: "image",
      src: brand.logos.footerNavy.src,
      width: brand.logos.footerNavy.width,
      height: brand.logos.footerNavy.height,
      bytes: brand.logos.footerNavy.bytes,
      altKey: "brand",
      recommendedSize: `${brand.logos.footerNavy.width}x${brand.logos.footerNavy.height}, 2x of the ${brand.logos.footerNavy.displayWidth}px display width, WebP`,
      format: "WebP with transparency",
      stockSearchTerms: [],
      available: true,
    },
    favicon: {
      id: "logo.favicon",
      kind: "image",
      src: versioned("/favicon.ico"),
      width: 48,
      height: 48,
      bytes: brand.icons.favicon.bytes,
      altKey: "brand",
      recommendedSize: "16, 32 and 48px favicon.ico generated by brand:optimize",
      format: "ICO",
      stockSearchTerms: [],
      available: true,
    },
    appleTouch: {
      id: "logo.appleTouch",
      kind: "image",
      src: versioned(brand.icons.appleTouch.src),
      width: brand.icons.appleTouch.width,
      height: brand.icons.appleTouch.height,
      bytes: brand.icons.appleTouch.bytes,
      altKey: "brand",
      recommendedSize: "180x180 PNG generated by brand:optimize",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
    icon192: {
      id: "logo.icon192",
      kind: "image",
      src: versioned(icon192.src),
      width: icon192.width,
      height: icon192.height,
      bytes: icon192.bytes,
      altKey: "brand",
      recommendedSize: "192x192 PNG generated by brand:optimize",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
    icon512: {
      id: "logo.icon512",
      kind: "image",
      src: versioned(icon512.src),
      width: icon512.width,
      height: icon512.height,
      bytes: icon512.bytes,
      altKey: "brand",
      recommendedSize: "512x512 PNG generated by brand:optimize",
      format: "PNG",
      stockSearchTerms: [],
      available: true,
    },
  },
  hero: {
    poster: {
      id: "hero.poster",
      kind: "image",
      src: hero.posters.desktop.src,
      width: hero.posters.desktop.width,
      height: hero.posters.desktop.height,
      bytes: hero.posters.desktop.bytes,
      altKey: "media.heroPoster",
      recommendedSize:
        "Generated by media:optimize at the source resolution when 1080p or larger, WebP, under 200KB",
      format: "WebP",
      stockSearchTerms: [
        "licensed city street footage",
        "licensed people and traffic footage",
        "licensed delivery footage",
      ],
      available: true,
    },
    posterPortrait: {
      id: "hero.posterPortrait",
      kind: "image",
      src: hero.posters.portrait.src,
      width: hero.posters.portrait.width,
      height: hero.posters.portrait.height,
      bytes: hero.posters.portrait.bytes,
      altKey: "media.heroPoster",
      recommendedSize: "Generated by media:optimize from a 9:16 crop, WebP, under 150KB",
      format: "WebP",
      stockSearchTerms: [
        "licensed city street footage portrait crop",
        "licensed people and traffic footage",
      ],
      available: true,
    },
    video: {
      id: "hero.video",
      kind: "video",
      sources: {
        mp4: hero.desktop.mp4.src,
        webm: hero.desktop.webm.src,
      },
      tabletSources: {
        mp4: hero.tablet.mp4.src,
        webm: hero.tablet.webm.src,
      },
      portraitSources: {
        mp4: hero.portrait.mp4.src,
        webm: hero.portrait.webm.src,
      },
      posterId: "hero.poster",
      portraitPosterId: "hero.posterPortrait",
      width: hero.desktop.width,
      height: hero.desktop.height,
      tabletWidth: hero.tablet.width,
      tabletHeight: hero.tablet.height,
      portraitWidth: hero.portrait.width,
      portraitHeight: hero.portrait.height,
      bytes: {
        mp4: hero.desktop.mp4.bytes,
        webm: hero.desktop.webm.bytes,
      },
      tabletBytes: {
        mp4: hero.tablet.mp4.bytes,
        webm: hero.tablet.webm.bytes,
      },
      portraitBytes: {
        mp4: hero.portrait.mp4.bytes,
        webm: hero.portrait.webm.bytes,
      },
      altKey: "media.heroPoster",
      ariaLabelKey: "media.heroVideo",
      recommendedSize:
        "Desktop 1920x1080, tablet 1280x720 and portrait 540x960 from a 1080p or larger source, about 11 seconds, 24fps, no audio, under 4MB desktop, 2MB tablet and 1MB portrait",
      format: "MP4 (H.264) and WebM (VP9)",
      stockSearchTerms: [
        "licensed city street footage",
        "licensed traffic footage",
        "licensed delivery footage",
        "licensed transport footage",
      ],
      available: true,
    },
  },
  home: {
    about: {
      id: "home.about",
      kind: "image",
      src: hero.posters.desktop.src,
      width: hero.posters.desktop.width,
      height: hero.posters.desktop.height,
      bytes: hero.posters.desktop.bytes,
      altKey: "media.homeAbout",
      recommendedSize: "4:5 crop, 1200x1500, licensed photography, WebP, under 180KB",
      format: "WebP",
      stockSearchTerms: [
        "licensed Nigerian road scene",
        "licensed transport workers",
        "licensed parcel handover",
      ],
      available: true,
      note: "TEMP: frame from the supplied hero clip. Replace with licensed 4:5 photography.",
    },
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
  advert: {
    id: "home.advert",
    kind: "advert",
    type: "file",
    sources: {
      mp4: advert.full.mp4.src,
      webm: advert.full.webm.src,
    },
    smallSources: {
      mp4: advert.small.mp4.src,
      webm: advert.small.webm.src,
    },
    poster: {
      id: "home.advertPoster",
      kind: "image",
      src: advert.poster.src,
      width: advert.poster.width,
      height: advert.poster.height,
      bytes: advert.poster.bytes,
      altKey: "media.advertPoster",
      recommendedSize: "1920x1080, 16:9, WebP, under 200KB",
      format: "WebP",
      stockSearchTerms: ["licensed Pryvo advert film still"],
      available: true,
    },
    width: advert.full.width,
    height: advert.full.height,
    durationSeconds: advert.durationSeconds,
    hasAudio: advert.audio.present,
    youtubeId: "",
    captions: [
      { locale: "en", src: "/captions/advert.en.vtt", label: "English", available: false },
      { locale: "ha", src: "/captions/advert.ha.vtt", label: "Hausa", available: false },
      { locale: "ar", src: "/captions/advert.ar.vtt", label: "العربية", available: false },
    ],
    temporary: false,
    ariaLabelKey: "media.advertVideo",
    note: `Supplied advert film at ${advert.full.width}x${advert.full.height}, ${advert.durationSeconds.toFixed(2)} seconds, audio ${advert.audio.present ? "present" : "absent"}. Captions still need native review. See docs/MEDIA_TODO.md.`,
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
} as const satisfies Record<string, MediaItem | Record<string, MediaItem>>;

export const heroPoster = media.hero.poster;
export const heroVideo = media.hero.video;
export const advertMedia = media.advert;
