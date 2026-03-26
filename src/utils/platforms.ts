import { Platform } from "./odesli";

export interface PlatformConfig {
  key: Platform;
  label: string;
  /** Patterns to match URLs from this platform */
  urlPatterns: RegExp[];
}

export const PLATFORMS: Record<string, PlatformConfig> = {
  spotify: {
    key: "spotify",
    label: "Spotify",
    urlPatterns: [/^https?:\/\/(open\.)?spotify\.com\//i, /^https?:\/\/play\.spotify\.com\//i],
  },
  tidal: {
    key: "tidal",
    label: "Tidal",
    urlPatterns: [/^https?:\/\/(www\.)?tidal\.com\//i, /^https?:\/\/listen\.tidal\.com\//i],
  },
  youtubeMusic: {
    key: "youtubeMusic",
    label: "YouTube Music",
    urlPatterns: [/^https?:\/\/music\.youtube\.com\//i],
  },
};

export function detectPlatform(url: string): PlatformConfig | undefined {
  for (const platform of Object.values(PLATFORMS)) {
    if (platform.urlPatterns.some((pattern) => pattern.test(url))) {
      return platform;
    }
  }
  return undefined;
}

export function isValidUrlForPlatform(url: string, platformKey: string): boolean {
  const platform = PLATFORMS[platformKey];
  if (!platform) return false;
  return platform.urlPatterns.some((pattern) => pattern.test(url));
}
