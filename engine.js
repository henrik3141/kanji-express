import {early} from './data/early.js';
import {late} from './data/late.js';
import {extra} from './data/extra.js';
import {preview} from './data/preview.js';
import {everydayCharacters} from './data/everyday-kanji.js';
import {uses, previewCharacters} from './data/readings.js';

const semester = [
  ...early, ...late,
  ...extra.map(([t, jp, kana, romaji, en, note]) => ({t, jp, kana, romaji, en, note})),
];
export const cards = [...semester, ...preview, ...previewCharacters, ...everydayCharacters];
export const byWord = new Map(cards.map(c => [c.jp, c]));
for (const [jp, rows] of Object.entries(uses)) {
  byWord.get(jp).readings = rows.map(([kana,romaji,word,spoken,gloss]) => ({
    kana, romaji, word,
    spoken: spoken ?? byWord.get(word).kana,
    gloss: gloss ?? byWord.get(word).en,
  }));
}
export const headings = {
  1: 'Linear algebra', 3: 'Matrices & vectors', 4: 'Sets & maps',
  5: 'Geometry & products', 6: 'Inverses', 7: 'Subspaces & span',
  8: 'Linear independence', 9: 'Bases & dimension'
};
export const kanjiDecks = {kanji:'Core',dailyKanji:'Everyday',previewKanji:'Preview'};
export const isKanjiDeck = deck => Object.hasOwn(kanjiDecks,deck);
export const sets = {
  all: 'All tutorials', math: 'Math terms', kanji: 'Single kanji', dailyKanji:'Everyday kanji',
  daily: 'Everyday words', preview: 'Chapters 11–13', previewKanji: 'Preview kanji',
  saved: 'Saved words', missed: 'Review mistakes',
  ...Object.fromEntries(Object.keys(headings).map(t => ['t'+t, 'Tutorial '+t]))
};
export const modes = {mixed:'Mixed', meaning:'Meaning', reading:'Reading', writing:'Japanese', context:'In context'};
export const route = [
  ['Nagoya','名古屋'], ['Fushimi','伏見'], ['Sakae','栄'], ['Shinsakae-machi','新栄町'],
  ['Chikusa','千種'], ['Imaike','今池'], ['Ikeshita','池下'], ['Kakuozan','覚王山'],
  ['Motoyama','本山'], ['Nagoya University','名古屋大学']
];

export const single = c => /^\p{Script=Han}$/u.test(c.jp);
export const source = c => c.t > 10 ? 'Chapter '+c.t+' preview' : c.jp === '八事' ? 'Chapter 1' : sets['t'+c.t];
export const newStats = () => ({words:{}, saved:[], streak:0, best:0, xp:0, rides:0, sound:true});

export function pool(deck, stats) {
  switch (deck) {
    case 'all': return semester;
    case 'math': return cards.filter(c => c.math && c.t < 10);
    case 'kanji': return semester.filter(single);
    case 'dailyKanji': return everydayCharacters;
    case 'previewKanji': return previewCharacters;
    case 'daily': return cards.filter(c => !c.math && !single(c));
    case 'preview': return preview;
    case 'saved': return cards.filter(c => stats.saved.includes(c.jp));
    case 'missed': return cards.filter(c => stats.words[c.jp]?.review);
    default: return semester.filter(c => c.t === +deck.slice(1));
  }
}

export function supports(c, mode) {
  if (mode === 'context') return !!c.sentence;
  if (mode === 'reading') return /\p{Script=Han}/u.test(c.jp);
  return true;
}

function shuffle(array) {
  const result = array.slice();
  for (let i = result.length-1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function pickWords(deck, mode, stats) {
  // Prefer new words and unresolved mistakes. All eight tutorials contribute
  // to the standard mixed ride, even if a tutorial has very few terms.
  const priority = c => {
    const s = stats.words[c.jp];
    return s?.review ? -1 : s?.seen || 0;
  };
  const ordered = shuffle(pool(deck, stats).filter(c => supports(c, mode)))
    .sort((a,b) => priority(a)-priority(b));
  if (deck !== 'all') return ordered.slice(0,10);
  const math = ordered.filter(c => c.math);
  const side = ordered.filter(c => !c.math);
  const first = !Object.keys(stats.words).length && mode === 'mixed';
  const intro = byWord.get('行列');
  const core = Object.keys(headings).map(t => first && t === '3' ? intro :
    math.find(c => c.t === +t)).filter(Boolean);
  const rest = [...side, ...math.filter(c => !core.includes(c))];
  const selection = shuffle([...core, ...rest.slice(0,10-core.length)]);
  return first ? [intro,...selection.filter(c => c !== intro)] : selection;
}

export const answerText = (c, mode, use=0) => mode === 'meaning' ? c.en :
  mode === 'reading' ? (c.readings?.[use].kana ?? c.kana) : c.jp;

export function choicesFor(card, mode, use=0) {
  const answer = answerText(card, mode, use);
  const choices = new Set([answer]);
  const synonyms = ['単射写像', '単射'];
  const candidates = shuffle(cards).filter(c => (c.t <= 9 || card.t > 10)
    && (!c.everydayKanji || card.everydayKanji)
    && c.en !== card.en && c.kana !== card.kana && supports(c,mode)
    && !(mode === 'reading' && card.readings?.some(r=>r.kana === c.kana))
    && !(synonyms.includes(card.jp) && synonyms.includes(c.jp)));
  // Keep distractors of a similar type, without offering two valid spellings.
  const distance = c => (single(card) !== single(c) ? 4 : 0)
    + (Boolean(c.math) !== Boolean(card.math) ? 3 : 0)
    + (c.t === card.t ? 0 : 1);
  for (const c of candidates.sort((a,b) => distance(a) - distance(b))) {
    choices.add(answerText(c,mode));
    if (choices.size === 4) break;
  }
  return shuffle([...choices]);
}

export function newRound(deck, mode, stats, retry) {
  const list = retry || pickWords(deck, mode, stats);
  const intro = !stats.xp && !Object.keys(stats.words).length && deck === 'all' && mode === 'mixed';
  const sequence = ['meaning','reading','writing','context','meaning','writing','reading','meaning','context','reading'];
  const questions = list.map((card, i) => {
    let type = mode === 'mixed' ? sequence[i] : mode;
    if (mode === 'mixed' && isKanjiDeck(deck)) {
      type = ['reading','meaning','reading','writing'][i%4];
    }
    if (!supports(card, type)) type = i%2 ? 'writing' : 'meaning';
    // Move to the next word context after a correct reading. A missed
    // reading keeps its original example on the next attempt.
    const use = type === 'reading' && card.readings ?
      (stats.words[card.jp]?.readings || 0) % card.readings.length : 0;
    const choices = intro && i === 0 && card.jp === '行列'
      ? ['Vector','Matrix','Equation','Basis'] : choicesFor(card, type, use);
    return {jp: card.jp, type, choices, use};
  });
  return {deck, mode, questions, index:0, retry:!!retry};
}

export function score(q, choice, stats) {
  if (q.result) return;
  const c = byWord.get(q.jp);
  const correct = choice === answerText(c, q.type, q.use);
  const points = correct ? (q.hint ? 5 : 10) : 0;
  q.result = {choice, correct, points};
  const s = stats.words[q.jp] ||= {seen:0, right:0};
  s.seen++;
  if (correct) s.right++;
  if (correct && q.type === 'reading' && c.readings) s.readings = (s.readings || 0) + 1;
  s.review = !correct;
  stats.streak = correct ? stats.streak+1 : 0;
  stats.best = Math.max(stats.streak, stats.best);
  stats.xp += points;
}
