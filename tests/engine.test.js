import test from 'node:test';
import assert from 'node:assert/strict';
import {
  answerText, byWord, cards, choicesFor, headings, modes, newRound, newStats,
  pickWords, pool, route, score, sets, source, supports
} from '../engine.js';

const lessons = {
  1: '線形代数学',
  3: '行列 方程式 ベクトル',
  4: '集合 写像 線形写像 単射 全射 全単射',
  5: '内積 直交 正射影 回転 行列の積 合成',
  6: '逆写像 逆行列 単位行列 正則行列 行基本変形 鏡映',
  7: '部分空間 零ベクトル スカラー倍 核 線形結合 張る',
  8: '線形独立 線形従属',
  9: '基底 標準基底 次元'
};
const solution = q => answerText(byWord.get(q.jp), q.type, q.use);
const japanese = items => items.map(item => item.jp);

test('each word has a unique key, a reading, a source and a study note', () => {
  assert.equal(byWord.size, cards.length);
  for (const c of cards) {
    assert.equal(byWord.get(c.jp), c);
    assert.match(c.kana, /^[ぁ-ゖー・]+$/u, c.jp);
    assert.ok(source(c), c.jp);
    for (const key of ['jp', 'romaji', 'en', 'note']) assert.ok(c[key]?.trim(), c.jp + ' ' + key);
    if (c.math) {
      assert.ok(c.parts && c.english && c.sentence, c.jp);
      assert.equal(c.sentence.split(c.jp).length, 2, 'one blank for ' + c.jp);
    }
  }
});

test('all eight handouts retain their key terms and previews stay separate', () => {
  const stats = newStats();
  assert.deepEqual(Object.keys(headings), Object.keys(lessons));
  for (const [t, terms] of Object.entries(lessons)) {
    const group = pool('t' + t, stats);
    for (const jp of terms.split(' ')) assert.ok(group.some(c => c.jp === jp && c.math), jp);
  }
  assert.deepEqual(pool('all', stats), cards.filter(c => c.t in lessons && !c.everydayKanji));
  assert.deepEqual(new Set(pool('preview', stats).map(c => c.t)), new Set([11, 12, 13]));
  assert.ok(pool('math', stats).every(c => c.math && c.t in lessons));
});

test('every supported prompt has four distinct choices and exactly one answer', () => {
  for (const c of cards) {
    for (const [type, key] of Object.entries({meaning:'en', reading:'kana', writing:'jp', context:'jp'})) {
      if (!supports(c, type)) continue;
      const choices = choicesFor(c, type);
      const label = c.jp + ' ' + type;
      assert.equal(choices.length, 4, label);
      assert.equal(new Set(choices).size, 4, label);
      assert.ok(choices.includes(c[key]), label);
      assert.equal(answerText(c, type), c[key], label);
      if (type === 'reading') assert.ok(/\p{Script=Han}/u.test(c.jp), label);
      if (type === 'context') assert.ok(c.sentence && c.english, label);
    }
  }
});

test('alternate terms are never distractors for one another', () => {
  for (const [a, b] of [
    ['線形結合','一次結合'], ['線形独立','一次独立'], ['線形従属','一次従属'],
    ['核','カーネル'], ['単射','単射写像']
  ]) {
    for (const mode of ['writing', 'context']) {
      assert.ok(!choicesFor(byWord.get(a), mode).includes(b), a);
      assert.ok(!choicesFor(byWord.get(b), mode).includes(a), b);
    }
  }
});

test('default trips start with the matrix example and keep all handouts in rotation', () => {
  const stats = newStats();
  assert.equal(route.length, 10);
  const first = newRound('all', 'mixed', stats).questions[0];
  assert.equal(first.jp, '行列');
  assert.equal(solution(first), 'Matrix');
  assert.ok(first.choices.includes('Matrix'));
  for (let ride = 0; ride < 5; ride++) {
    const {questions} = newRound('all', 'mixed', stats);
    const terms = questions.map(q => byWord.get(q.jp));
    assert.equal(new Set(japanese(terms)).size, route.length);
    assert.deepEqual(new Set(terms.filter(c => c.math).map(c => String(c.t))), new Set(Object.keys(lessons)));
    for (const q of questions) score(q, solution(q), stats);
  }
  assert.equal(stats.xp, 500);
});

test('all deck and mode combinations respect eligibility, including small and empty pools', () => {
  const stats = newStats();
  for (const deck of Object.keys(sets)) {
    for (const mode of Object.keys(modes)) {
      const eligible = pool(deck, stats).filter(c => supports(c, mode));
      const {questions} = newRound(deck, mode, stats);
      assert.equal(questions.length, Math.min(eligible.length, route.length), deck + ' ' + mode);
      assert.equal(new Set(japanese(questions)).size, questions.length);
      for (const q of questions) {
        assert.ok(eligible.includes(byWord.get(q.jp)));
        assert.ok(mode === 'mixed' ? q.type !== 'mixed' : q.type === mode);
        assert.ok(supports(byWord.get(q.jp), q.type));
        assert.ok(q.choices.includes(solution(q)));
      }
    }
  }
  stats.saved = ['行', '線形代数学'];
  assert.deepEqual(new Set(japanese(newRound('saved', 'reading', stats).questions)), new Set(stats.saved));
  assert.equal(newRound('kanji', 'reading', stats).questions.length, 10);
});

test('practice prioritizes unresolved mistakes, then unseen words, then familiar words', () => {
  const stats = newStats();
  stats.saved = ['行列', '基底', '核'];
  stats.words = {
    行列: {seen:2, right:2, review:false},
    基底: {seen:4, right:3, review:true}
  };
  assert.deepEqual(japanese(pickWords('saved', 'mixed', stats)), ['基底', '核', '行列']);
  assert.ok(japanese(pickWords('all', 'mixed', stats)).includes('基底'));
  assert.ok(!japanese(pickWords('all', 'mixed', stats)).includes('行列'));
});

test('score once per question, halve hinted XP, track streaks and resolve retries', () => {
  const stats = newStats();
  const {questions} = newRound('t1', 'context', stats);
  const [right, hinted, wrong, skipped] = questions;
  score(right, solution(right), stats);
  score(right, null, stats);
  assert.equal(right.result.points, 10);
  assert.equal(stats.words[right.jp].seen, 1);
  hinted.hint = true;
  score(hinted, solution(hinted), stats);
  assert.equal(hinted.result.points, 5);
  assert.equal(stats.streak, 2);
  score(wrong, wrong.choices.find(v => v !== solution(wrong)), stats);
  score(skipped, null, stats);
  assert.equal(stats.best, 2);
  assert.equal(stats.streak, 0);
  assert.equal(stats.xp, 15);
  assert.deepEqual(new Set(japanese(pool('missed', stats))), new Set([wrong.jp, skipped.jp]));
  const retry = newRound('t1', 'context', stats, [wrong, skipped].map(q => byWord.get(q.jp)));
  assert.ok(retry.retry);
  assert.equal(retry.index, 0);
  assert.deepEqual(japanese(retry.questions), [wrong.jp, skipped.jp]);
  for (const q of retry.questions) {
    assert.ok(!q.result && !q.hint);
    score(q, solution(q), stats);
    assert.deepEqual(stats.words[q.jp], {seen:2, right:1, review:false});
  }
  assert.equal(stats.xp, 35);
  assert.deepEqual(pool('missed', stats), []);
  assert.deepEqual(newStats().words, {});
});
