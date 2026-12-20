# Sunbird BD — মৌটুসি

Offline bilingual (EN/বাংলা) field guide to the sunbirds of Bangladesh.
Factory run #691 (2026-12-20, 12:00 Asia/Dhaka slot).

**Live:** https://fahad3235.github.io/sunbird-bd/

## Problem

Bangladesh's sunbirds (মৌটুসি) are tiny, fast and easy to confuse — five regular
varieties, three common and two harder to find, plus two hill species on the
Sylhet checklist. There was no small offline bilingual guide that separates
them by what you actually see.

## Features

- **Guide** — 8 source-labelled facts (Daily Star, Avibase, IOU, IUCN).
- **Species** — 7 species (purple, purple-rumped, crimson, ruby-cheeked,
  purple-throated, black-throated, Mrs Gould's) with male/female ID, habitat,
  typical size and IUCN status; search EN/বাংলা/scientific name, filter by group.
- **Compare** — all 7 side by side in one table.
- **Places** — 8 searchable places (Mirpur Botanical Garden to Sylhet hills)
  with the species to look for.
- **ID Helper** — tick clues you saw; ranked likely species.
- **Sighting Log** — localStorage, validated (place required, no future dates,
  count 1–200). Notes, not proof.
- **Quiz** — 8 bilingual questions, best score saved.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, 390px mobile,
  zero network requests.

## Stack

Plain HTML/CSS/JS, no dependencies, no build step. `js/core.js` holds data +
pure logic (shared by browser and Node tests); `js/app.js` is the UI.

## Prerequisites / Install / Dev

Any modern browser. Clone and open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # 31/31 unit tests
node tests/smoke.mjs      # 36/36 headless-Chromium smoke @1280+@390
```

Smoke needs a Playwright `chromium_headless_shell` in `~/.cache/ms-playwright`.

## Deployment

Static site — GitHub Pages from `main` root.

## Limitations / honesty

- Bangla names are the commonly used / literal names, not an official checklist.
- Sizes are typical values, labelled as such.
- "Five regular varieties" follows The Daily Star; black-throated and
  Mrs Gould's are included from the Avibase Sylhet checklist and labelled
  hill species — they are not expected in the Dhaka plain.
- All 7 are IUCN Least Concern globally; that does not make wild birds
  legal to trap or trade.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md).
