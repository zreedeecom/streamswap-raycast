/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** After Converting - What to do after a link is converted */
  "defaultAction": "both" | "copy" | "open"
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `spotify-to-tidal` command */
  export type SpotifyToTidal = ExtensionPreferences & {}
  /** Preferences accessible in the `spotify-to-youtube-music` command */
  export type SpotifyToYoutubeMusic = ExtensionPreferences & {}
  /** Preferences accessible in the `tidal-to-spotify` command */
  export type TidalToSpotify = ExtensionPreferences & {}
  /** Preferences accessible in the `tidal-to-youtube-music` command */
  export type TidalToYoutubeMusic = ExtensionPreferences & {}
  /** Preferences accessible in the `youtube-music-to-spotify` command */
  export type YoutubeMusicToSpotify = ExtensionPreferences & {}
  /** Preferences accessible in the `youtube-music-to-tidal` command */
  export type YoutubeMusicToTidal = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `spotify-to-tidal` command */
  export type SpotifyToTidal = {
  /** Spotify URL (or leave empty for clipboard) */
  "url": string
}
  /** Arguments passed to the `spotify-to-youtube-music` command */
  export type SpotifyToYoutubeMusic = {
  /** Spotify URL (or leave empty for clipboard) */
  "url": string
}
  /** Arguments passed to the `tidal-to-spotify` command */
  export type TidalToSpotify = {
  /** Tidal URL (or leave empty for clipboard) */
  "url": string
}
  /** Arguments passed to the `tidal-to-youtube-music` command */
  export type TidalToYoutubeMusic = {
  /** Tidal URL (or leave empty for clipboard) */
  "url": string
}
  /** Arguments passed to the `youtube-music-to-spotify` command */
  export type YoutubeMusicToSpotify = {
  /** YouTube Music URL (or leave empty for clipboard) */
  "url": string
}
  /** Arguments passed to the `youtube-music-to-tidal` command */
  export type YoutubeMusicToTidal = {
  /** YouTube Music URL (or leave empty for clipboard) */
  "url": string
}
}

