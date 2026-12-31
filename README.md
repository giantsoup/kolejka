# Kolejka

[Open the illustrated guide](https://giantsoup.github.io/kolejka/) · [Get the PDF](https://giantsoup.github.io/kolejka/Kolejka.pdf)

An unofficial, English-language companion to Karol Madaj’s Polish board game. Follow a four-player day, explore the board, or open Ściąga to look up a card, player count or rule. Polish labels match the pieces in the box.

## Take it offline on iPhone

1. In Safari, open the guide and choose **Share → Add to Home Screen**. Turn on **Open as Web App** and tap **Add**.
2. While still connected, open **Kolejka** from the new icon. Wait for **Ready offline** on the cover or in Chapters.
3. Try reopening the guide in Airplane Mode. To keep a separate copy, save the PDF in Files under **On My iPhone** before the trip.

The guide saves its position locally. The service worker caches all lessons, artwork, fonts, icons and animations. Source links and the separate PDF download require an internet connection. Clearing website data removes local progress and the offline cache.

## Build

GitHub Pages serves the committed `docs/` directory. Run `node build.mjs` after editing the files in `src/` or the embedded assets. The build refreshes the service worker cache version. The downloadable PDF is a separate edition with still illustrations.

The checks use Playwright. Install it locally with `npm install --no-save playwright` and `npx playwright install chromium webkit`. Run `node checks/verify.cjs` and `node checks/regression.cjs` against the build. To regenerate the PNG icons from the original three-pawn storefront in `assets/kolejka.svg`, run `node checks/icons.cjs` before building.

## Sources

Rules follow the [Polish Trefl booklet](https://www.trefl.com/media/instruction/0/1/01228_instrukcja.pdf) and the printed cards. Historical context draws on the [IPN booklet](https://edukacja.ipn.gov.pl/download/210/403725/GBinstrukcja2013podglad.pdf). The board is shown in a photograph of a physical copy. The guide uses original diagrams and illustrations. Font licenses are in `assets/fonts/`.
