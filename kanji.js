import {byWord,kanjiDecks,pool,source} from './engine.js';
import {icon} from './icons.js';

const characters = Object.fromEntries(Object.keys(kanjiDecks).map(deck=>[deck,pool(deck)]));
export const study = {deck:'kanji', index:0, hide:false, revealed:false};
export const studying = () => characters[study.deck][study.index];

export function moveStudy(delta) {
  const n = characters[study.deck].length;
  study.index = (study.index + n + delta) % n;
  study.revealed = false;
}

export const markWord = (c,r) => r.word.replace(c.jp,`<mark>${c.jp}</mark>`);

export function readingRows(c, selected=0) {
  const rows = c.readings.map((r,i) => {
    const index = r.word.indexOf(c.jp);
    // In 方法 both characters read ほう. Highlight only the requested one.
    const from = index === r.word.length-1 ? r.spoken.lastIndexOf(r.kana) : r.spoken.indexOf(r.kana);
    const kanaWord = r.spoken.slice(0,from)+'<mark>'+r.kana+'</mark>'+r.spoken.slice(from+r.kana.length);
    return `<div class="pronunciation">
      <div class="syllable"><b lang="ja">${r.kana}</b><small>${r.romaji}</small></div>
      <div class="word-example">
        <div lang="ja">${markWord(c,r)} <span>${kanaWord}</span></div>
        <small>${r.gloss}</small>
      </div>
      <button class="circle listen" data-do="say-word" data-word="${c.jp}" data-index="${i}" aria-label="Hear ${r.word}">${icon('volume',19)}</button>
    </div>`;
  });
  if (selected) rows.unshift(...rows.splice(selected,1));
  return `<div class="pronunciations">${rows.join('')}</div>`;
}

export function characterPicker(close) {
  return `<div class="row"><h2 id="title">Choose a kanji</h2>${close}</div>
    ${Object.entries(characters).map(([deck,list])=>`
      <h3 class="pick-heading">${deck==='previewKanji'?'Chapters 11–13':kanjiDecks[deck]} · ${list.length} kanji</h3>
      <div class="kanji-grid">${list.map((c,index)=>`
        <button lang="ja" data-do="pick-kanji" data-deck="${deck}" data-index="${index}" aria-pressed="${c===studying()}" title="${c.en}">${c.jp}</button>`).join('')}
      </div>`).join('')}`;
}

export function studyCard(bookmark,trace) {
  const c = studying();
  const hidden = study.hide && !study.revealed;
  return `<article class="ticket writing-desk">
    <div class="study-head row">
      <h1 tabindex="-1">Single kanji</h1>
      <button data-do="read-quiz" class="quiz-link">Quiz readings ${icon('arrow',17)}</button>
    </div>
    <div class="study-body">
      <div class="row tools">
        <button class="chip" data-do="kanji-list">${icon('layers',17)} ${kanjiDecks[study.deck]} · ${study.index+1} / ${characters[study.deck].length} ${icon('down',15)}</button>
        ${bookmark(c)}
      </div>
      <div class="study-target">
        <div lang="ja" class="practice-grid">${c.jp}</div>
        <div><p class="muted">${source(c)}</p><h2>${c.en}</h2>${trace(c)}</div>
      </div>
      <div class="row read-head"><h3>Readings in context</h3>
        <label><input type="checkbox" id="hide-readings" ${study.hide?'checked':''}> Hide answers</label>
      </div>
      ${hidden ? `<div class="reveal-area"><button class="primary" data-do="reveal">Show readings</button></div>` : readingRows(c)}
      <div class="row browse">
        <button data-do="prev-kanji" class="secondary">${icon('arrow',17)} Previous</button>
        <button data-do="next-kanji" class="primary">Next kanji ${icon('arrow',17)}</button>
      </div>
    </div>
  </article>`;
}

export function lookupUse(button) {
  const r = byWord.get(button.dataset.word).readings[+button.dataset.index];
  return {jp:r.word,kana:r.spoken,romaji:r.romaji};
}
