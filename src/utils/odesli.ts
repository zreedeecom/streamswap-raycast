export type Platform =
  | "spotify"
  | "itunes"
  | "appleMusic"
  | "youtube"
  | "youtubeMusic"
  | "google"
  | "googleStore"
  | "pandora"
  | "deezer"
  | "tidal"
  | "amazonMusic"
  | "amazonStore"
  | "soundcloud"
  | "napster"
  | "yandex"
  | "spinrilla"
  | "audius"
  | "audiomack"
  | "anghami"
  | "boomplay";

export type ApiProvider =
  | "spotify"
  | "itunes"
  | "youtube"
  | "google"
  | "pandora"
  | "deezer"
  | "tidal"
  | "amazon"
  | "soundcloud"
  | "napster"
  | "yandex"
  | "spinrilla"
  | "audius"
  | "audiomack"
  | "anghami"
  | "boomplay";

export interface PlatformLink {
  country: string;
  url: string;
  entityUniqueId: string;
  nativeAppUriMobile?: string | null;
  nativeAppUriDesktop?: string | null;
}

export interface Entity {
  id: string;
  type: "song" | "album";
  title: string;
  artistName: string;
  thumbnailUrl: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  apiProvider: ApiProvider;
  platforms: Platform[];
}

export interface OdesliResponse {
  entityUniqueId: string;
  userCountry: string;
  pageUrl: string;
  linksByPlatform: Partial<Record<Platform, PlatformLink>>;
  entitiesByUniqueId: Record<string, Entity>;
}

export class OdesliError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
  ) {
    super(message);
    this.name = "OdesliError";
  }
}

const API_BASE = "https://api.song.link/v1-alpha.1/links";

export async function lookupLinks(url: string): Promise<OdesliResponse> {
  const endpoint = `${API_BASE}?url=${encodeURIComponent(url)}`;

  let response;
  try {
    response = await fetch(endpoint);
  } catch (error) {
    throw new OdesliError("Network error. Check your internet connection and try again.");
  }

  if (response.status === 429) {
    throw new OdesliError("Rate limited by song.link API. Please wait a moment and try again.");
  }

  if (response.status === 404) {
    throw new OdesliError("Song not found. The link may be invalid or the song is not indexed yet.");
  }

  if (!response.ok) {
    throw new OdesliError(`song.link API error (HTTP ${response.status}). Try again later.`, response.status);
  }

  const data = (await response.json()) as OdesliResponse;
  return data;
}

export function getEntityInfo(data: OdesliResponse): { title: string; artist: string } | undefined {
  const entity = data.entitiesByUniqueId[data.entityUniqueId];
  if (!entity) return undefined;
  return { title: entity.title, artist: entity.artistName };
}
