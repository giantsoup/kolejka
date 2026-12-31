# Kolejka

[Przewodnik po polsku](https://giantsoup.github.io/kolejka/?lang=pl) · [PDF po polsku](https://giantsoup.github.io/kolejka/Kolejka-PL.pdf)

[English guide](https://giantsoup.github.io/kolejka/?lang=en) · [English PDF](https://giantsoup.github.io/kolejka/Kolejka.pdf)

An unofficial bilingual companion to Karol Madaj’s Polish board game. Follow a four-player day, explore the board, or open Ściąga to look up a card, player count or rule. Polish labels match the pieces in the box.

Choose **Polski** or **English** on the cover or in **Chapters**. Both languages work offline, share one bookmark and keep the same board view when you switch.

## Po polsku

Wybierz **Polski** na okładce lub w menu **Chapters**. Aby korzystać z obu wersji językowych bez internetu, dodaj przewodnik do ekranu początkowego w Safari. Otwórz go z nowej ikony i poczekaj na komunikat **Działa offline**. Aktualizację znajdziesz w menu **Rozdziały → Pobierz najnowszą wersję**.

## Take it offline on iPhone

1. In Safari, open the guide and choose **Share → Add to Home Screen**. Turn on **Open as Web App** and tap **Add**.
2. While still connected, open **Kolejka** from the new icon. Wait for **Ready offline** on the cover or in Chapters.
3. Try reopening the guide in Airplane Mode. To keep a separate copy, save the PDF in Files under **On My iPhone** before the trip.

The guide saves its position locally. The service worker caches all lessons, artwork, fonts, icons and animations. Source links and the separate PDF download require an internet connection. Clearing website data removes local progress and the offline cache.

## Refresh a saved copy

While online, open **Chapters → Get latest version**. The guide verifies the download before replacing the offline copy and reopens at the cover. To continue the lesson you were reading, tap **Chapters → Resume**.

If an older copy has no update button, [open the updater](https://giantsoup.github.io/kolejka/update.html). A Home Screen installation has its own storage, so reopen it online and check for **Ready offline** there as well.

## Build

GitHub Pages serves the committed `docs/` directory. Run `node build.mjs` after editing the files in `src/` or the embedded assets. The build refreshes the service worker cache version. The downloadable PDF is a separate edition with still illustrations.

The checks use Playwright. Install it locally with `npm install --no-save playwright` and `npx playwright install chromium webkit`. Run `node checks/verify.cjs`, `node checks/regression.cjs` and `node checks/update.cjs` against the build. To regenerate the PNG icons from the original three-pawn storefront in `assets/kolejka.svg`, run `node checks/icons.cjs` before building.

## Sources

Rules follow the [Polish Trefl booklet](https://www.trefl.com/media/instruction/0/1/01228_instrukcja.pdf) and the printed cards. Historical context draws on the [IPN booklet](https://edukacja.ipn.gov.pl/download/210/403725/GBinstrukcja2013podglad.pdf). The board is shown in a photograph of a physical copy. The guide uses original diagrams and illustrations. Font licenses are in `assets/fonts/`.
