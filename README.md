# Kanji Express

[Play Kanji Express](https://henrik3141.github.io/kanji-express/) · [Study single kanji](https://henrik3141.github.io/kanji-express/#kanji) · [Bring a matrix to RREF](https://henrik3141.github.io/kanji-express/#rref) · [Open the word bank](https://henrik3141.github.io/kanji-express/#bank)

A Japanese vocabulary game for students in Henrik Bachmann’s Linear Algebra I course at Nagoya University, Fall 2026. The game follows Kuma-sensei on the journey from Nagoya Station to Higashiyama Campus.

## On the train

- Choose **All tutorials** for a ten-stop trip with material from every vocabulary handout. The first question introduces 行列. Later rounds favor mistakes and unfamiliar words.
- Choose **Mixed** to switch to meanings, readings, Japanese spellings or sentences. Answer with A–D or 1–4, then press Enter to continue. On a phone, tap the answer and **Next stop**.
- Each correct answer earns 10 XP, or 5 XP with a hint. Get three different words right from the same handout to collect its stamp.
- Math entries include a Japanese sentence with a translation, a definition or course concept, and a worked example. Tap a reference to open the relevant page of [Linear Algebra I & II, version 24](https://www.henrikbachmann.com/uploads/7/7/6/3/77634444/linearalgebra_v24.pdf), by Henrik Bachmann, Tue Tai Nguyen and Vic Austen. **Trace kanji** opens a handwriting pad for ungraded practice.
- Use **Word bank** to search, bookmark words or hear a reading. Pronunciation uses a Japanese voice supplied by the browser or device when available. The header speaker controls game sounds.

The app needs no account. Progress, bookmarks and the current round stay in local storage in this browser. Clearing site data clears them. There is no class leaderboard or student database.

## Single kanji and readings

Choose **Kanji**, then use the deck button to pick a character. **Hide answers** lets you recall its readings before revealing them. **Quiz readings** tests the highlighted character in a particular word. For example, 行 is ぎょう in 行列 and い in 行きます. After a correct answer, the next reading question for that character uses its next example.

## Row reduction

Set the row and column counts, tap an entry to replace the initial zero, then choose **Bring to rref**. The grid accepts up to 6 rows and 7 columns, with up to 18 characters per entry. Enter integers, decimals or fractions such as `-2/3`. **Augmented matrix** treats the last column as the right-hand side and reports the number of solutions over the real numbers.

Playback starts at five seconds per operation. Pause, move back and forth, change the speed, jump to the result or open **All steps**. **Edit matrix** returns to the original entries. Arithmetic uses exact rational numbers with `BigInt`. Large fractions scroll within the matrix.

The player uses Algorithm 1.4 and the notation of Definitions 2.6–2.7. It shows one row operation at a time. Load **Example 10** to follow the order printed on page 19, where the second pivot is normalized last. Cards for Examples 4 and 10 can load the corresponding augmented matrices directly.

## Vocabulary

The main set contains 182 entries, including 48 mathematical terms and 134 related words, kanji and expressions. It draws on the Kuma-sensei pages of handouts 1 and 3–9, including original lesson material by Vic Austen, and the Chapter 1 location 八事. Handout 2 has no vocabulary page. The nine extra math terms for Chapters 11–13 are a separate preview. In total, 57 math entries link to the notes.

The character picker covers all 119 distinct kanji in those spellings. The 55 core characters include all the kanji in the semester math terms. There are 53 additional cards from everyday words and 11 preview cards. These supplemental cards leave the original 182-entry tutorial rotation intact.

## Development

This is a static site with no build step. Serve the repository root over HTTP, for example with `python3 -m http.server 8000`, and open [localhost](http://localhost:8000/). Run `node --test` using Node 22 or newer to check vocabulary coverage, quiz logic, TeX rendering, matrix arithmetic and row-operation diagrams. GitHub Pages serves the root of `main`.

The math cards live in `data/early.js`, `data/late.js` and `data/preview.js`. Give each word one unique Japanese spelling and use the same English label for synonyms. The Japanese example must contain the target once. Shorter cards for individual kanji and everyday words live in `data/extra.js`. Contextual readings live in `data/readings.js` and `data/everyday-kanji.js`. Use `$...$` for inline LaTeX and `$$...$$` for display equations. The page numbers are printed numbers. `math.js` accounts for the cover when linking to the PDF. The Japanese font is a subset. Expand it when adding new characters.

## Credits

[KaTeX](https://katex.org/) 0.19.1 is served locally. The distribution’s `katex.mjs` is named `katex.js` here, with a WOFF2-only stylesheet. See its [MIT license](vendor/katex/LICENSE) and [font licenses](vendor/katex/OFL.txt).

The trip is inspired by the [university’s directions to campus](https://en.nagoya-u.ac.jp/campus/maps/access/) and the [Nagoya subway map](https://www.city.nagoya.jp/_res/projects/default_project/_page_/001/017/236/english2026.pdf#page=24). The cityscape is an imagined view of Nagoya.

The city, bear conductor and campus illustrations were created with OpenAI image generation. The springtime illustration in `assets/campus.webp` adapts [Toyota Auditorium of Nagoya University by Wiiii](https://commons.wikimedia.org/wiki/File:Toyota_Auditorium_of_Nagoya_University.jpg), redrawing the façade with cherry trees and a new landscape. The photograph and this adaptation are licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

[Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) and [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp) are locally hosted subsets. Their SIL Open Font Licenses are in [Nunito-OFL.txt](assets/Nunito-OFL.txt) and [Noto-OFL.txt](assets/Noto-OFL.txt).
