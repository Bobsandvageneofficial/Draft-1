// Global configuration constants
export const APP_CONFIG = {
  name: 'React App',
  version: '1.0.0',
  description: 'A modern React application with routing and dark mode',
  author: 'Your Name',
} as const;

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

export const THEME = {
  STORAGE_KEY: 'theme-preference',
  MODES: {
    LIGHT: 'light',
    DARK: 'dark',
    SYSTEM: 'system',
  }
} as const;

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
} as const;

export const UI_CONSTANTS = {
  MOBILE_BREAKPOINT: 768,
  ANIMATION_DURATION: 200,
  DEBOUNCE_DELAY: 300,
} as const;

export const SOCIAL_LINKS = {
  x: "https://x.com/Bobsandvagene_o",
  telegram: "https://t.me/bobsandvagene_official",
  instagram: "https://instagram.com/bobsandvagene_official",
  discord: "https://discord.gg/V4xjY6WY",
  reddit: "https://reddit.com/r/yourcommunity",
  youtube: "https://youtube.com/@yourhandle",
  tiktok: "https://tiktok.com/@bobsandvagene_official",
  email: "mailto:hello@bobsandvagene.com",
};

export const BOBS = {
  CONTRACT_ADDRESS: "Enter_Your_BOBS_Mint_Address",
  DECIMALS: 6
};

export const NFT = {
  COLLECTION_ADDRESS: "Enter_Your_UncleNFT_Collection_Address"
};

export const LINKS = {
  REPORT_FORM_URL: "#",
  LITEPAPER_URL: "#",
  HOW_TO_BUY_GUIDE: "#"
};