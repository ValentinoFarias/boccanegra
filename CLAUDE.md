@AGENTS.md

# Boccanegra

This project has two jobs, and both matter equally:

1. **Publish**: it is the public website of Boccanegra, Valentino Farias's music project.
2. **Backup**: it keeps a copy of the finished work (masters and covers) in its best quality.

The repository is public, and so is everything in it. The WAV and MP3 downloads are public on purpose.

## Where everything lives

| What | Where | Quality |
|---|---|---|
| WAV masters | GitHub release `masters` (not in git) | Original, untouched |
| Original covers | `originals/covers/` | Original, untouched |
| Songs for the player and MP3 downloads | `public/audio/<album-id>/` | MP3 320 kbps |
| Covers for the website | `public/images/albums/` | WebP, 1200 px |
| Albums, tracks and links | `src/data/albums.js` | |
| Which tooth opens which album | `src/data/teeth.js` | |

Cloning the repository does not bring the WAVs. To get them:

```sh
gh release download masters --repo ValentinoFarias/boccanegra --dir masters
```

## Backup rules

- Never delete, overwrite, resize, convert or compress anything in `originals/` or in the `masters` release. If a file has to be replaced, ask first.
- Always make web versions from the original (WAV or full-size cover), never from another compressed copy.
- `originals/` stays outside `public/` and is never linked from the website, so it doesn't slow it down.
- Audio is never lower than 320 kbps. Don't reduce the quality of any work without asking.
- WAVs go in the release, not in git: GitHub rejects files over 100 MB, and they would make every deploy heavier.
- This is one copy, not the only one. Valentino should also keep the originals on an external drive.

## Adding a release

1. Copy the original cover to `originals/covers/<album-id>.<ext>`.
2. Make the web cover: `public/images/albums/<album-id>.webp`, 1200 px.
3. Make the MP3 from the WAV: 320 kbps, with title, artist, album and track number tags.
4. Upload the WAV, after asking: `gh release upload masters <song-name>.wav`. Use the same name as the MP3.
5. Add the album to `src/data/albums.js` and set its `albumId` on a tooth in `src/data/teeth.js`.
6. Check that every download works before pushing. Songs that are on an EP and also a single share one file.

## Known gaps

- **Colors**: the original cover is lost. `colors-screenshot.jpg` is a screenshot of it, and `colors-photo-without-text.jpg` is the original photo, useful to remake it.
- The backup covers finished work only. Logic, Ableton and Pro Tools sessions, stems and PSD files are not here.

## Working on the code

- Work, commit and push directly on `main`. Commit and push only when asked.
- Plain CSS in `src/assets/css/style.css`: one section per component, all media queries at the bottom.
- Simple, commented code that a junior developer can follow.
