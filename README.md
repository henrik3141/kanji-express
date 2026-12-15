# Kanji Express

[Play Kanji Express](https://henrik3141.github.io/kanji-express/) · [Open the word bank](https://henrik3141.github.io/kanji-express/#bank)

A Japanese vocabulary game for students in Henrik Bachmann’s Linear Algebra I course at Nagoya University, Fall 2026. The game follows Kuma-sensei on the journey from Nagoya Station to Higashiyama Campus.

## On the train

- Choose **All tutorials** for a ten-stop trip with material from every vocabulary handout. The first question introduces 行列. Later rounds favor mistakes and unfamiliar words.
- Choose **Mixed** to switch to meanings, readings, Japanese spellings or sentences. Answer with A–D or 1–4, then press Enter to continue. On a phone, tap the answer and **Next stop**.
- Each correct answer earns 10 XP, or 5 XP with a hint. Get three different words right from the same handout to collect its stamp.
- Open a word to see a memory cue. Math entries also have a kanji breakdown, an example from linear algebra and a Japanese sentence with translation. **Trace kanji** opens a handwriting pad for ungraded practice.
- Use **Word bank** to search, bookmark words or hear a reading. Pronunciation uses a Japanese voice supplied by the browser or device when available. The header speaker controls game sounds.

The app needs no account. Progress, bookmarks and the current round stay in local storage in this browser. Clearing site data clears them. There is no class leaderboard or student database.

## Vocabulary

The main set contains 182 entries, including 48 mathematical terms and 134 related words, kanji and expressions. It draws on the Kuma-sensei pages of handouts 1 and 3–9, including original lesson material by Vic Austen, and the Chapter 1 location 八事. Handout 2 has no vocabulary page. The nine extra words for Chapters 11–13 are a separate preview.

## Development

This is a static site with no runtime dependencies. Serve the repository root over HTTP, for example with `python3 -m http.server 8000`, and open [localhost](http://localhost:8000/). Run `node --test` using Node 22 or newer to check the vocabulary and game rules. GitHub Pages serves the root of `main`.

The math cards live in `data/early.js`, `data/late.js` and `data/preview.js`. Give each word one unique Japanese spelling and use the same English label for synonyms. The Japanese example must contain the target once. Shorter cards for individual kanji and everyday words live in `data/extra.js`. The Japanese font is a subset. Expand it when adding new characters.

## Credits

The trip is inspired by the [university’s directions to campus](https://en.nagoya-u.ac.jp/campus/maps/access/) and the [Nagoya subway map](https://www.city.nagoya.jp/_res/projects/default_project/_page_/001/017/236/english2026.pdf#page=24). The cityscape is an imagined view of Nagoya.

The city, bear conductor and campus illustrations were created with OpenAI image generation. The springtime illustration in `assets/campus.webp` adapts [Toyota Auditorium of Nagoya University by Wiiii](https://commons.wikimedia.org/wiki/File:Toyota_Auditorium_of_Nagoya_University.jpg), redrawing the façade with cherry trees and a new landscape. The photograph and this adaptation are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

[Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) and [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp) are locally hosted subsets. Their SIL Open Font Licenses are in [Nunito-OFL.txt](assets/Nunito-OFL.txt) and [Noto-OFL.txt](assets/Noto-OFL.txt).
