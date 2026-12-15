import {isKanjiDeck, cards, byWord, modes, sets, headings, pool, route, source, supports,
  newStats, newRound, score, answerText} from './engine.js';
import {icon} from './icons.js';
import {tracePad} from './trace.js';
import {lecture, typeset} from './math.js';
import {study, studying, studyCard, markWord, readingRows, lookupUse, moveStudy, characterPicker} from './kanji.js';
import {loadExample, mountReduction, stopReduction} from './rref.js';

const $ = selector => document.querySelector(selector);
const main = $('main');
const modal = $('dialog');
const key = 'kanji-express.v1';
let stored, temporary = false;
try { stored = JSON.parse(localStorage.getItem(key)); }
catch { temporary = true; }
const stats = stored?.stats || newStats();
if (stored?.study && isKanjiDeck(stored.study.deck)) {
  Object.assign(study, stored.study);
  if (!studying()) study.index = 0;
}
let round = stored?.round || newRound('all', 'mixed', stats);
let page, toastTimer, detailWord, bankDeck = 'everything', search = '', context;
const current = () => round.questions[round.index];
const card = () => byWord.get(current().jp);
const number = n => n.toLocaleString('en',{notation:n>=1000?'compact':'standard'});
const stamps = {1:'線形',3:'行列',4:'写像',5:'回転',6:'逆',7:'核',8:'独立',9:'基底'};
const stampCount = t => pool('t'+t,stats).filter(c => stats.words[c.jp]?.right).length;
const letters = 'ABCD';

function persist() {
  try { localStorage.setItem(key,JSON.stringify({stats,round,study})); }
  catch { temporary = true; }
}
function toast(text) {
  clearTimeout(toastTimer);
  const el = $('#toast');
  (modal.open ? modal : document.body).append(el);
  el.textContent = text;
  el.classList.add('on');
  toastTimer = setTimeout(() => el.classList.remove('on'), 2300);
}
function chime(notes) {
  if (!stats.sound || !window.AudioContext) return;
  context ||= new AudioContext();
  if (context.state === 'suspended') context.resume().catch(()=>{});
  notes.forEach((hz,i) => {
    const t = context.currentTime + i*.11;
    const tone = context.createOscillator(), gain = context.createGain();
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(.001,t);
    gain.gain.linearRampToValueAtTime(.075,t+.015);
    gain.gain.exponentialRampToValueAtTime(.001,t+.35);
    tone.connect(gain).connect(context.destination);
    tone.start(t);
    tone.stop(t+.38);
  });
}
function speak(c) {
  const fallback = () => toast(`No Japanese voice available · ${c.kana} · ${c.romaji}`);
  if (!window.speechSynthesis) return fallback();
  speechSynthesis.cancel();
  const voice = speechSynthesis.getVoices().find(v => v.lang.startsWith('ja'));
  if (!voice && speechSynthesis.getVoices().length) return fallback();
  const reading = new SpeechSynthesisUtterance(c.jp==='次は'?'つぎわ':c.jp==='張'?'ハ':c.kana);
  reading.lang = 'ja-JP';
  if (voice) reading.voice = voice;
  reading.rate = .85;
  reading.onerror = event => {
    if (!['canceled','interrupted'].includes(event.error)) fallback();
  };
  speechSynthesis.speak(reading);
}
window.speechSynthesis?.getVoices();

const action = (id, glyph, label, size = 21, cls='') =>
  `<button class="circle ${cls}" data-do="${id}" aria-label="${label}" title="${label}">${icon(glyph,size)}</button>`;
function bookmark(c) {
  const saved = stats.saved.includes(c.jp);
  return action('save', saved?'saved':'save',saved?'Remove from saved words':'Save word',23,saved?'marked':'');
}
const audio = () => action('audio','volume','Hear the Japanese reading',22,'listen');
const bear = '<img src="assets/kuma.webp" alt="Kuma-sensei" class="kuma">';
const tabs = {practice:'Practice',kanji:'Kanji',bank:'Word bank',rref:'RREF',progress:'Progress'};
function header() {
  $('nav').innerHTML = Object.entries(tabs).map(([id,name])=>
    `<a href="#${id}" ${page===id?'aria-current="page"':''}>${icon(id)}${name}</a>`).join('');
  $('.account').innerHTML = `<a href="#progress" title="Consecutive correct answers" aria-label="Streak ${stats.streak}">${icon('fire',24)} ${number(stats.streak)}</a>
    <a href="#progress" title="Total experience points">${icon('star',23)} ${number(stats.xp)} XP</a>
    <span class="divider"></span>${action('sound',stats.sound?'volume':'mute',stats.sound?'Mute sound effects':'Enable sound effects')}`;
}
function routeBar() {
  const n = round.questions.length, i = round.index;
  const start = route.length - n;
  const stations = route.slice(start);
  const label = stations[i][0];
  return `<section class="route" aria-label="Stop ${i+1} of ${n}, ${label}">
    <div class="line-info"><b>${icon('pin',17)}${i===n-1?'名古屋大学':label}</b>
      <span>Stop ${i+1} <em>/</em> ${n}</span>
      <b>${icon('flag',17)}Nagoya University</b></div>
    <div class="rail" style="--done:${n === 1 ? 100 : 100*i/(n-1)}%">
      ${stations.map(([name,jp],j)=>`<span title="${name} · ${jp}" class="station ${i===j?'here':i>j?'past':''}">${i===j?icon('train',33):''}</span>`).join('')}
    </div></section>`;
}
const hasKanji = c => /\p{Script=Han}/u.test(c.jp);
const trace = c => hasKanji(c) ? `<button class="link" data-do="trace">${icon('write',17)} Trace kanji</button>` : '';
const questionText = {meaning:'What does this mean?', reading:'How do you read this?', writing:'Which is the Japanese word?',context:'Which word fits the sentence?'};

function prompt(q,c) {
  const len = c.jp.length;
  const sizes = `style="--chars:${Math.max(3,len)}"`;
  if (q.type === 'writing') return `<h1 class="english" tabindex="-1">${c.en}</h1>`;
  if (q.type === 'reading' && c.readings) {
    const r = c.readings[q.use ?? 0];
    return `<h1 class="japanese target-reading" lang="ja" tabindex="-1">${c.jp}</h1>
      <p class="cue-word"><span lang="ja">${markWord(c,r)}</span> · ${r.gloss}</p>`;
  }
  if (q.type === 'context') return `<h1 class="context" tabindex="-1" lang="ja">${c.sentence.split(c.jp).map(typeset).join('<span class="gap">　　</span>')}</h1><p class="translation">${typeset(c.english)}</p>`;
  return `<h1 tabindex="-1" class="japanese" lang="ja" ${sizes}>${c.jp}${q.type==='meaning'?audio():''}</h1>`;
}

function hint(q,c) {
  if (!q.hint) return '';
  const text = q.type === 'reading' ? `Starts with ${answerText(c,q.type,q.use).slice(0,1)} · ${c.en}` :
    q.type === 'meaning' ? `${c.kana} · ${c.romaji}${c.parts?.includes(' · ') ? ' · '+c.parts.split(' · ')[0] : ''}` :
    q.type === 'context' ? `${c.kana} · ${c.en}` : c.jp === c.kana ? c.romaji : `${c.kana} · ${c.romaji}`;
  return `<div class="hint" role="status">${icon('bulb',17)}${text}</div>`;
}
function practice() {
  if (!current()) return finish();
  const q = current(), c = card();
  if (q.result) return feedback(q,c);
  return `<article class="ticket">
    ${routeBar()}
    <div class="quiz">
      <div class="row tools">
        <button data-do="choose" class="chip" title="Choose a word set and question type">${icon('layers',18)} ${round.retry?'Retry':sets[round.deck]} ${icon('down',15)}</button>
        <button data-do="mode" class="chip quiet" title="Change question type">${icon('settings',17)} ${modes[round.mode]}</button>
        ${bookmark(c)}
      </div>
      <div class="prompt">
        ${prompt(q,c)}
        ${hint(q,c)}
        <p class="question">${q.type==='reading' && c.readings ? 'How is this kanji read here?' : questionText[q.type]}</p>
      </div>
      <div class="answers">
        ${q.choices.map((v,i)=>`<button data-do="answer" data-n="${i}" class="option ${q.type==='meaning'?'':'jp-option'}"><span class="key">${letters[i]}</span><span ${q.type==='meaning'?'':'lang="ja"'}>${v}</span></button>`).join('')}
      </div>
      <div class="bottom row">
        <button data-do="hint" class="help" ${q.hint?'disabled':''}>${bear}<span>${icon('bulb',18)} ${q.hint?'Hint shown':'Get a hint'}</span></button>
        <button data-do="skip" class="skip">Skip ${icon('arrow',19)}</button>
      </div>
    </div></article>`;
}

function details(c, use=0, onlyKanji=false) {
  const example = c.math?.exampleRef.match(/^Example (4|10)\b/)?.[1];
  const target = c.readings?.[use] || c;
  const inWord = c.readings && c.readings[use].word !== c.jp;
  return `<section class="details">
    <div class="result-word"><strong lang="ja">${c.jp}</strong>${inWord ? '' : audio()}</div>
    <div class="reading"><span lang="ja">${target.kana}</span> · ${target.romaji}</div>
    <h2>${c.en}</h2>
    ${c.readings ? readingRows(c,use) : ''}
    ${!onlyKanji && c.parts && !c.readings ? `<p class="parts">${c.parts}</p>` : ''}
    ${!onlyKanji && !c.previewKanji ? `<p class="note">${typeset(c.note)}</p>` : ''}
    ${!onlyKanji && c.sentence ? `<div class="sentence"><p lang="ja">${c.sentence.split(c.jp).map(typeset).join(`<mark>${c.jp}</mark>`)}</p><p>${typeset(c.english)}</p></div>` : ''}
    ${!onlyKanji && c.math ? lecture(c.math) : ''}
    ${!onlyKanji && example ? `<button class="link" data-do="load-example" data-example="${example}">${icon('rref')} Load Example ${example} in RREF ${icon('arrow',16)}</button>` : ''}
  </section>`;
}
function feedback(q,c) {
  const {choice,correct,points} = q.result;
  const text = correct ? `Correct! +${points} XP` : choice===null ? 'Skipped' : 'Not quite';
  return `<article class="ticket">
    ${routeBar()}
    <div class="feedback">
      <div class="row">
        <strong tabindex="-1" role="status" class="verdict ${correct?'good':'again'}">${icon(correct?'check':choice===null?'arrow':'cross')} ${text}</strong>
        <span class="muted">${source(c)}</span>${bookmark(c)}
      </div>
      ${q.stamp ? `<a href="#progress" class="earned-note">${icon('star',18)} You earned the ${stamps[c.t]} stamp! ${icon('right',16)}</a>` : ''}
      ${!correct && choice ? `<p class="attempt">You chose <s>${choice}</s></p>` : ''}
      ${details(c,q.use,isKanjiDeck(round.deck))}
      <div class="row feedback-actions">${trace(c)}
        <button data-do="next" class="primary">${round.index===round.questions.length-1?'See results':'Next stop'} ${icon('arrow')}</button>
      </div>
    </div>
  </article>`;
}

function finish() {
  const qs = round.questions, missed = qs.filter(q => !q.result.correct);
  const points = qs.reduce((n,q) => n+q.result.points,0);
  return `<article class="ticket arrival">
    <div class="campus"><span>${icon('pin',17)} 名古屋大学</span></div>
    <div class="finish">
      <h1 tabindex="-1">Welcome to campus!</h1>
      <div class="results"><strong>${qs.length-missed.length} / ${qs.length} correct</strong><strong>${icon('star')} +${points} XP</strong></div>
      <p>${missed.length?'Take another look at the words you missed.':'Perfect ride! よくできました！'}</p>
      <div class="actions">
        ${missed.length ? `<button class="secondary" data-do="retry">${icon('repeat',17)} Retry ${missed.length} missed</button>`:''}
        <button class="primary" data-do="again">New round ${icon('arrow')}</button>
      </div>
      <button class="link" data-do="choose">${icon('settings',17)} Change practice settings</button>
      <h2>Trip review</h2>
      ${qs.map(q=>`<button class="summary" data-do="detail" data-word="${q.jp}">
        <span class="${q.result.correct?'good':'again'}">${icon(q.result.correct?'check':'cross',17)}</span>
        <b lang="ja">${q.jp}</b><span>${byWord.get(q.jp).en}</span>${icon('right',17)}</button>`).join('')}
    </div></article>`;
}

const deckLabel = d => headings[d.slice(1)] ? `${sets[d]} · ${headings[d.slice(1)]}` : sets[d];
function setOptions(active, all=false) {
  const options = all ? `<option value="everything">All words</option>` : '';
  const group = keys => keys.map(d=>`<option value="${d}" ${active===d?'selected':''}>${deckLabel(d)} (${pool(d,stats).length})</option>`).join('');
  return options + group(['all','math','kanji','dailyKanji','daily','saved','missed']) +
    `<optgroup label="By handout">${group(Object.keys(headings).map(t=>'t'+t))}</optgroup>` +
    `<optgroup label="Preview">${group(['preview','previewKanji'])}</optgroup>`;
}

function openModal(html) {
  document.body.append($('#toast'));
  modal.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
const closeButton = action('close','cross','Close');
function choose(focusMode=false) {
  detailWord = null;
  openModal(`<div class="row"><h2 id="title">Practice settings</h2>${closeButton}</div>
    <form id="config">
      <label for="deck">Word set</label>
      <select id="deck">${setOptions(round.deck)}</select>
      <p id="deck-help" class="muted"></p>
      <label for="mode">Question type</label>
      <select id="mode">${Object.entries(modes).map(([k,v])=>`<option value="${k}" ${round.mode===k?'selected':''}>${v}</option>`).join('')}</select>
      <p id="mode-help" class="muted"></p>
      <p id="count" aria-live="polite"></p>
      <button class="primary wide">Start new round ${icon('arrow')}</button>
      <p class="fine">${current() && (round.index || current().result) ? 'This replaces the current trip. Your progress is saved.' : 'Each correct answer earns 10 XP, or 5 XP with a hint.'}</p>
    </form>`);
  const update = () => {
    const deck = $('#deck').value, mode = $('#mode').value;
    const available = pool(deck, stats);
    const n = available.filter(c => supports(c,mode)).length;
    $('#deck-help').textContent = ({
      all:'A mix of math and everyday Japanese from all eight vocabulary handouts.',
      saved:'Bookmark a word during practice or in the word bank to save it here.',
      missed:'Missed and skipped words stay here until you answer them correctly.',
      preview:'Extra words for the final three chapters of Linear Algebra I.',
      math:'Math terms from the semester, with Japanese examples.',
      kanji:'Isolate one character at a time. For readings, the word shows which sound to choose.',
      dailyKanji:'More single kanji from the everyday words on the handouts.',
      previewKanji:'Single characters introduced in the preview of Chapters 11–13.',
      daily:'Words from everyday life in Japan that appear in the handouts.'
    })[deck] || 'Math terms, everyday words and kanji from this handout.';
    $('#mode-help').textContent = ({
      mixed:'Switch between meanings, readings, Japanese words and example sentences.',
      meaning:'See a Japanese word and pick its English meaning.',
      writing:'See an English meaning and pick its Japanese spelling.',
      reading:'Choose the hiragana reading. For a single kanji, read only the highlighted character in the example.',
      context:'Fill the gap in a Japanese math sentence using the English translation.'
    })[mode];
    if (isKanjiDeck(deck)) {
      if (mode==='mixed') $('#mode-help').textContent = 'Practice only individual kanji, their readings and meanings.';
    }
    $('#count').textContent = n ? `${Math.min(n,10)} ${n===1?'question':'questions'} · ${n} available ${n===1?'word':'words'}` :
      available.length ? 'No matches. Try a different question type.' : 'No words here yet. Choose another set.';
    $('#config button').disabled = !n;
  };
  $('#config').onchange = e => {
    if (e.target.id === 'deck' && isKanjiDeck(e.target.value)) {
      $('#mode').value = 'reading';
    }
    update();
  };
  $('#config').onsubmit = e => {
    e.preventDefault();
    start($('#deck').value,$('#mode').value);
  };
  update();
  $(focusMode?'#mode':'#deck').focus();
}

function showDetail(c, tracing=false) {
  detailWord = c;
  openModal(`<div class="row"><h2 id="title" class="small-title">${source(c)}</h2>${bookmark(c)} ${closeButton}</div>
    ${tracing ? `<p class="practice-word" lang="ja">${c.jp}</p><p class="muted center">${c.kana} · ${c.en}</p><div id="pad"></div><button class="link" data-do="info">${icon('bank',16)} Word details</button>`
    : `${details(c,0,page==='kanji' || (page==='bank' && isKanjiDeck(bankDeck)))}<div class="row detail-actions">${trace(c)}<button data-do="close" class="primary">Done</button></div>`}`);
  if (tracing) {
    const el = $('#pad');
    document.fonts.ready.then(() => { if (el.isConnected) tracePad(el,c.jp); });
  }
}

function bank() {
  return `<article class="sheet">
    <div class="row"><h1 tabindex="-1">Word bank</h1><span id="total" class="muted"></span></div>
    <div class="filters">
      <label class="search">${icon('search')}<input type="search" id="find" placeholder="Kanji, kana, romaji or English" aria-label="Search words"></label>
      <select id="bank-set" aria-label="Filter word bank">${setOptions(bankDeck,true)}</select>
    </div>
    <div id="list"></div>
  </article>`;
}
const normalize = s => s.normalize('NFKC').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u0308\s’'.-]/g,'')
  .replace(/[ァ-ヶ]/g,x=>String.fromCharCode(x.charCodeAt(0)-96));
function updateBank() {
  const words = bankDeck==='everything' ? cards : pool(bankDeck,stats);
  const query = normalize(search);
  const bankList = words.filter(c => !query || [c.jp,c.kana,c.romaji,c.en,c.romaji.replaceAll('ō','ou').replaceAll('ū','uu'),
      ...(c.readings?.flatMap(r=>[r.kana,r.romaji]) || [])]
    .some(v=>normalize(v).includes(query)));
  $('#total').textContent = `${bankList.length} ${bankList.length===1?'word':'words'}`;
  $('#list').innerHTML = bankList.length ? bankList.map(c=>
    `<button class="entry" data-do="detail" data-word="${c.jp}">
      <span><strong lang="ja">${c.jp}</strong><span class="sub">${c.readings ? [...new Set(c.readings.map(r=>r.kana))].join(' / ') : c.kana} · ${c.romaji}</span></span>
      <span>${c.en}<span class="sub">${source(c)}</span></span>
      ${icon(stats.saved.includes(c.jp)?'saved':'right',18)}
    </button>`).join('') : '<p class="empty">No words found. Try another search or word set.</p>';
}

function progress() {
  const data = Object.values(stats.words), seen = pool('all',stats).filter(c=>stats.words[c.jp]).length;
  const answers = data.reduce((a,b)=>a+b.seen,0), right = data.reduce((a,b)=>a+b.right,0);
  const groups = Object.keys(headings).map(k=>'t'+k);
  return `<article class="sheet record">
    <div class="row"><h1 tabindex="-1">Your progress</h1>${bear}</div>
    <div class="metrics">
      ${[[stats.rides,'Trips'],[answers ? Math.round(right/answers*100)+'%':'—','Accuracy'],[stats.best,'Best streak'],[stats.xp,'Total XP']].map(([v,k])=>`<div><strong>${v}</strong>${k}</div>`).join('')}
    </div>
    <div class="actions">
      ${['missed','saved'].map(d => `<button class="secondary" data-do="study" data-deck="${d}" ${pool(d,stats).length?'':'disabled'}>${icon(d==='missed'?'repeat':'save',18)} ${sets[d]} (${pool(d,stats).length})</button>`).join('')}
    </div>
    <h2>Station stamps</h2>
    <p class="muted">Answer three different words correctly in a tutorial to earn its stamp.</p>
    <div class="stamps">${Object.keys(headings).map(t => {
      const count = Math.min(stampCount(t),3);
      return `<button data-do="study" data-deck="t${t}" aria-label="Practice Tutorial ${t}, ${count} out of 3 for stamp">
        <span class="stamp ${count===3?'earned':''}"><small>T ${t.padStart(2,'0')}</small><b lang="ja">${stamps[t]}</b><small>${count===3?'★ ★ ★':count+' / 3'}</small></span>
      </button>`;
    }).join('')}</div>
    <h2>Semester vocabulary</h2>
    <p class="muted">You’ve practiced ${seen} of ${pool('all',stats).length} words. Choose a topic to start a round.</p>
    ${groups.concat('preview','kanji','dailyKanji','previewKanji').map(d=>{
      const set = pool(d,stats), count = set.filter(c => stats.words[c.jp]?.seen).length;
      return `<button class="topic" data-do="study" data-deck="${d}">
        <span>${d==='preview'?'Preview · Chapters 11–13':deckLabel(d)}</span>
        <span>${count} / ${set.length}</span>
        <progress value="${count}" max="${set.length}"></progress>${icon('right',16)}</button>`;
    }).join('')}
    <p class="fine">${temporary?'Storage is unavailable. Progress lasts until you close this page.':'Progress is saved in this browser on this device.'}</p>
    <button class="link" data-do="credits">About Kanji Express</button>
  </article>`;
}

function about() {
  openModal(`<div class="row"><h2 id="title">Kanji Express</h2>${closeButton}</div>
    <div class="about">
    <p>Practice the Japanese words from Henrik Bachmann’s Fall 2026 Linear Algebra I course at Nagoya University. The vocabulary follows the Kuma-sensei lessons, including original material by Vic Austen.</p>
    <p>In <a href="#kanji">Kanji</a>, study individual characters or quiz yourself on their readings. In <a href="#rref">RREF</a>, enter a matrix and follow each row operation.</p>
    <p>Math cards follow <a href="https://www.henrikbachmann.com/uploads/7/7/6/3/77634444/linearalgebra_v24.pdf">Linear Algebra I &amp; II, version 24</a>, by Henrik Bachmann, Tue Tai Nguyen and Vic Austen. Tap a numbered reference to open the notes.</p>
    <p>Each full ride follows the <a href="https://en.nagoya-u.ac.jp/campus/maps/access/">route to Higashiyama Campus</a>. Tutorial 2 had no vocabulary page. Chapters 11–13 have a separate preview.</p>
    <p>Choose A–D or 1–4 to answer, then Enter to continue. Correct answers earn 10 XP, or 5 with a hint. A streak counts consecutive correct answers. The speaker beside a word uses your browser’s Japanese voice when available.</p>
    <p>The campus illustration is adapted from <a href="https://commons.wikimedia.org/wiki/File:Toyota_Auditorium_of_Nagoya_University.jpg">Wiiii’s photograph of Toyoda Auditorium</a> and shared under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. The artwork was created with AI.</p>
    </div>`);
}

function render(focus=false) {
  if (page === 'rref') stopReduction();
  page = Object.hasOwn(tabs,location.hash.slice(1)) ? location.hash.slice(1) : 'practice';
  header();
  main.className = page;
  if (page === 'rref') mountReduction(main);
  else main.innerHTML = page === 'kanji' ? studyCard(bookmark,trace) : ({bank,progress,practice})[page]();
  if (page === 'kanji') $('#hide-readings').onchange = e => {
    study.hide = e.target.checked;
    study.revealed = false;
    persist();
    render();
    $('#hide-readings').focus({preventScroll:true});
  };
  if (page === 'bank') {
    $('#find').value = search;
    $('#find').oninput = e => { search = e.target.value; updateBank(); };
    $('#bank-set').onchange = e => { bankDeck = e.target.value; updateBank(); };
    updateBank();
  }
  if (focus) main.querySelector('[tabindex="-1"]')?.focus({preventScroll:true});
  scrollTo(0,0);
}
function start(deck,mode,retry) {
  if (modal.open) modal.close();
  if (!retry && !pool(deck,stats).some(c=>supports(c,mode))) {
    deck = 'all';
    mode = 'mixed';
  }
  round = newRound(deck,mode,stats,retry);
  persist();
  if (page !== 'practice') location.hash = 'practice';
  else render(true);
}
function answer(index) {
  const q = current();
  if (!q || q.result) return;
  const c = card(), isNew = !stats.words[q.jp]?.right;
  score(q,index === null ? null : q.choices[index],stats);
  if (isNew && !c.everydayKanji && q.result.correct && stamps[c.t] && stampCount(c.t) === 3) {
    q.stamp = true;
  }
  persist();
  chime(q.stamp ? [523,659,784,988,1046] : q.result.correct ? [659,880] : [349,294]);
  render(true);
}
function advance() {
  if (!current()?.result) return;
  round.index++;
  if (!current()) {
    stats.rides++;
    chime([523,659,784,1046]);
  }
  persist();
  render(true);
  if (current() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const train = main.querySelector('.here svg');
    const prev = main.querySelector('.here').previousElementSibling;
    const dx = prev.getBoundingClientRect().x - train.parentNode.getBoundingClientRect().x;
    train.animate([{translate:dx+'px 0'}, {translate:'0 -3px',offset:.8}, {translate:'0 0'}],{duration:440,easing:'ease-in-out'});
  }
}
function toggleSaved(button,c) {
  const saved = stats.saved.includes(c.jp);
  if (saved) stats.saved = stats.saved.filter(jp => jp!==c.jp);
  else stats.saved.push(c.jp);
  persist();
  button.outerHTML = bookmark(c);
  (modal.open?modal:main).querySelector('[data-do="save"]')?.focus({preventScroll:true});
  toast(saved?'Removed from saved words':'Saved to word bank');
}

document.addEventListener('click',e => {
  const button = e.target.closest('button[data-do]');
  if (!button || button.disabled) return;
  const selected = () => modal.open ? detailWord : page==='kanji' ? studying() : card();
  switch (button.dataset.do) {
    case 'load-example':
      if (modal.open) modal.close();
      loadExample(Number(button.dataset.example));
      location.hash = 'rref';
      break;
    case 'read-quiz': start(study.deck,'reading'); break;
    case 'kanji-list': detailWord = null; openModal(characterPicker(closeButton)); break;
    case 'pick-kanji':
      study.deck = button.dataset.deck;
      study.index = +button.dataset.index;
      modal.close();
      browse(0);
      break;
    case 'reveal': study.revealed = true; render(true); break;
    case 'prev-kanji': browse(-1); break;
    case 'next-kanji': browse(1); break;
    case 'say-word': speak(lookupUse(button)); break;
    case 'choose': choose(); break;
    case 'mode': choose(true); break;
    case 'close': modal.close(); break;
    case 'save': toggleSaved(button,selected()); break;
    case 'answer': answer(+button.dataset.n); break;
    case 'hint':
      current().hint = true;
      persist();
      main.innerHTML = practice();
      main.querySelector('.option').focus({preventScroll:true});
      break;
    case 'skip': answer(null); break;
    case 'next': advance(); break;
    case 'retry': start(round.deck,round.mode,round.questions.filter(q=>!q.result.correct).map(q=>byWord.get(q.jp))); break;
    case 'again': start(round.deck,round.mode); break;
    case 'sound':
      stats.sound = !stats.sound;
      persist();
      header();
      chime([659,880]);
      toast(stats.sound?'Sound effects on':'Sound effects off');
      break;
    case 'audio': speak(selected()); break;
    case 'detail': showDetail(byWord.get(button.dataset.word)); break;
    case 'trace': showDetail(selected(),true); break;
    case 'info': showDetail(selected()); break;
    case 'study': start(button.dataset.deck,'mixed'); break;
    case 'credits': about(); break;
  }
});
function browse(delta) {
  moveStudy(delta);
  persist();
  render(true);
}

document.addEventListener('keydown',e => {
  if (page==='kanji' && !modal.open && !e.altKey && !e.ctrlKey && !e.metaKey) {
    if (e.key==='ArrowRight') browse(1);
    if (e.key==='ArrowLeft') browse(-1);
  }
  if (page!=='practice' || !current() || modal.open || e.altKey || e.metaKey || e.ctrlKey || e.repeat) return;
  const k = e.key.toUpperCase();
  if (current().result) {
    if (k==='ENTER' && !e.target.closest('button,a')) { e.preventDefault(); advance(); }
    return;
  }
  if (/^[A-D1-4]$/.test(k)) {
    e.preventDefault();
    answer(letters.includes(k) ? letters.indexOf(k) : Number(k)-1);
  }
});
modal.addEventListener('click', e => {
  if (e.target !== modal) return;
  const r = modal.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
});
modal.addEventListener('close', () => {
  document.body.append($('#toast'));
  if (!detailWord) return;
  if (page === 'bank') {
    $('#bank-set').innerHTML = setOptions(bankDeck,true);
    updateBank();
    main.querySelector(`[data-word="${detailWord.jp}"]`)?.focus({preventScroll:true});
  } else if (page==='kanji') {
    main.querySelector('[data-do="save"]').outerHTML = bookmark(studying());
  } else if (page==='practice' && current()) {
    main.querySelector('[data-do="save"]').outerHTML = bookmark(card());
  }
  detailWord = null;
});
window.addEventListener('hashchange',()=>{ if (modal.open) modal.close(); render(true); });
persist();
render();
