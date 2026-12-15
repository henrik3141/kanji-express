import test from 'node:test';
import assert from 'node:assert/strict';
import {answerText, byWord, cards, choicesFor, newRound, newStats, pool, score, single} from '../engine.js';
import {lecture, pageLink, typeset} from '../math.js';
import {readingRows} from '../kanji.js';
import {matrixMarkup} from '../matrix-notation.js';
import {lectureMatrix, reduceMatrix} from '../reduction.js';

test('every math card links to both V24 sources and renders with strict KaTeX', () => {
  const math = cards.filter(c=>c.math);
  assert.equal(pool('math').length,48);
  assert.equal(math.length,57);
  for (const c of cards) {
    for (const text of [c.note,c.sentence,c.english].filter(Boolean)) {
      assert.doesNotMatch(typeset(text), /\$|katex-error/, c.jp);
    }
    if (!c.math) continue;
    const html = lecture(c.math);
    assert.doesNotMatch(html, /\$|katex-error/, c.jp);
    assert.equal(html.match(/#page=\d+/g)?.length,2,c.jp);
    for (const key of ['definition','example']) assert.ok(c.math[key].length>30,c.jp);
    assert.match(html,/class="katex-mathml"/,c.jp);
  }
  assert.match(pageLink('Example 10 · pp. 17–18'),/linearalgebra_v24\.pdf#page=18$/);
  assert.match(pageLink('Proposition 2.12 · p. 21'),/#page=22$/);
  assert.equal(typeset('<script>&'), '&lt;script&gt;&amp;');
});

test('each single kanji has highlighted word examples and unambiguous reading choices', () => {
  for (const c of cards.filter(single)) {
    assert.ok(c.readings?.length,c.jp);
    assert.equal(c.kana,c.readings[0].kana,c.jp);
    const kana = new Set(c.readings.map(r=>r.kana));
    c.readings.forEach((r,i)=>{
      assert.ok(r.word.includes(c.jp),r.word);
      assert.ok(r.spoken.includes(r.kana),r.word);
      assert.ok(r.romaji && r.gloss,r.word);
      const choices = choicesFor(c,'reading',i);
      assert.equal(new Set(choices).size,4,c.jp);
      assert.deepEqual(choices.filter(v=>kana.has(v)),[r.kana],r.word);
      assert.equal(answerText(c,'reading',i),r.kana,r.word);
      const markup = readingRows(c,i);
      assert.ok(markup.includes('<mark>'+c.jp+'</mark>'),r.word);
      assert.ok(markup.includes('<mark>'+r.kana+'</mark>'),r.word);
      assert.doesNotMatch(markup,/undefined/,r.word);
    });
  }
});

test('missed readings repeat the same word, correct readings rotate through examples', () => {
  const stats = newStats();
  const next = () => newRound('kanji','reading',stats,[byWord.get('行')]).questions[0];
  const inMatrix = next();
  score(inMatrix, 'い', stats);
  assert.equal(inMatrix.result.correct,false);
  assert.equal(next().use,0);
  score(next(),'ぎょう',stats);
  assert.equal(next().use,1);
  score(next(),'い',stats);
  assert.equal(next().use,0);
  assert.equal(stats.words['行'].readings,2);
});

test('all three operations display source factors, elbow arrows and the augmented column', () => {
  const {steps} = reduceMatrix(lectureMatrix(4));
  assert.deepEqual(new Set(steps.map(s=>s.kind)),new Set(['R1','R2','R3']));
  for (const step of steps) {
    const html = matrixMarkup(step.before,{step,augmented:true});
    assert.equal(html.match(/class="la-factor"/g)?.length || 0,step.kind==='R3'?0:1);
    assert.equal(html.match(/<line x1="0" x2="100%"/g)?.length || 0,{R1:1,R2:0,R3:2}[step.kind]);
    assert.equal(html.match(/la-last/g).length,step.before.length);
    assert.ok(html.includes('la-'+step.kind));
  }
});


test('the character decks cover every kanji in the semester and preview vocabulary', () => {
  const chars = [...pool('kanji'),...pool('dailyKanji'),...pool('previewKanji')];
  const terms = [...pool('all'), ...pool('preview')];
  assert.equal(pool('all').length,182);
  assert.equal(chars.length,119);
  assert.deepEqual(new Set(chars.map(c=>c.jp)),new Set(terms.flatMap(c=>c.jp.match(/\p{Script=Han}/gu) || [])));
});
