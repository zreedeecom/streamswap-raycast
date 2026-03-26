# StreamSwap

Convert music links between Spotify, Tidal, and YouTube Music instantly from Raycast.

## Commands

| Command | Description |
|---------|-------------|
| Spotify to Tidal | Convert a Spotify link to Tidal |
| Spotify to YouTube Music | Convert a Spotify link to YouTube Music |
| Tidal to Spotify | Convert a Tidal link to Spotify |
| Tidal to YouTube Music | Convert a Tidal link to YouTube Music |
| YouTube Music to Spotify | Convert a YouTube Music link to Spotify |
| YouTube Music to Tidal | Convert a YouTube Music link to Tidal |

## Usage

1. Copy a music link from any supported platform
2. Open Raycast and search for the conversion you need (e.g. "Spotify to Tidal")
3. The link is automatically read from your clipboard, converted, and the result is copied back and/or opened in your browser

You can also type a URL directly as a command argument instead of copying it first.

## Preferences

- **After Converting**: Choose what happens after a successful conversion (default: Copy & Open in Browser)
  - Copy & Open in Browser
  - Copy to Clipboard Only
  - Open in Browser Only

## How It Works

StreamSwap uses the [Odesli/song.link](https://odesli.co/) API to find matching tracks across platforms. No API key is required for basic usage (rate-limited to ~10 requests/minute).

## Architecture

```
src/
  utils/
    odesli.ts        # Typed API client for the Odesli/song.link service
    platforms.ts     # Platform URL detection and validation (regex patterns)
    convert.ts       # Shared conversion flow (clipboard → API → output)
  spotify-to-tidal.ts            # Command entry points — thin wrappers
  spotify-to-youtube-music.ts    # that call convertLink() with
  tidal-to-spotify.ts            # the appropriate source/target
  tidal-to-youtube-music.ts      # platform keys
  youtube-music-to-spotify.ts
  youtube-music-to-tidal.ts
```

### Flow

1. Each command calls `convertLink(props, sourcePlatform, targetPlatform)`
2. `convertLink` checks the argument first, then the clipboard for a valid source URL
3. Calls `lookupLinks(url)` which hits the Odesli API
4. Extracts the target platform URL from `linksByPlatform`
5. Copies/opens based on user preference, shows HUD with song info

### Key Types

- `OdesliResponse` — Full API response with `linksByPlatform` and `entitiesByUniqueId`
- `PlatformLink` — URL and metadata for a single platform result
- `Entity` — Song/album metadata (title, artist, thumbnail)
- `PlatformConfig` — Platform label + URL regex patterns for detection

## Development

```bash
# Install dependencies
npm install

# Run in development mode (opens in Raycast)
npm run dev

# Build
npm run build

# Lint
npm run lint

# Auto-fix lint issues
npm run fix-lint
```

## License

MIT
