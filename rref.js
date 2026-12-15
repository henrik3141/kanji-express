import {icon} from './icons.js';
import {typeset, pageLink} from './math.js';
import {lectureMatrix, reduceMatrix, texNumber} from './reduction.js';
import {matrixMarkup} from './matrix-notation.js';
import {mountInput} from './matrix-input.js';

const input = {entries:Array.from({length:3},()=>['0','0','0']),augmented:false};
let root, reduction, position = 0, timer, playing = false, delay = 5000;
const get = selector => root.querySelector(selector);
const math = source => typeset('$'+source+'$');
const ref = label => `<a href="${pageLink(label)}" target="_blank" rel="noopener">${label} ↗</a>`;
const rref = () => math(input.augmented ? '\\rref(A\\mid b)' : '\\rref(A)');

function instructions() {
  return `<details class="row-legend">
    <summary>How to read the row operations</summary>
    <p><b>(R1)</b> The circled number multiplies the row beside it. Add that multiple to the row at the arrowhead. Only the latter row changes.</p>
    <p><b>(R2)</b> A circled number without an arrow multiplies the adjacent row by that nonzero number.</p>
    <p><b>(R3)</b> A double arrow interchanges two rows.</p>
    <p>${math('\\sim')} means the matrices are row equivalent.</p>
    <p>${ref('Algorithm 1.4 · p. 11')} &nbsp; ${ref('Definitions 2.6–2.7 · p. 18')}</p>
  </details>
  <details class="row-legend">
    <summary>What is row-reduced echelon form?</summary>
    <p>A matrix is in row-reduced echelon form (RREF) when all three conditions hold.</p>
    <ol>
      <li>The first nonzero entry of each nonzero row is ${math('1')}. It is called a pivot.</li>
      <li>Every row above a pivot has a pivot further to the left. In particular, zero rows come last.</li>
      <li>All other entries in a pivot column are zero.</li>
    </ol>
    <p>The rank ${math('\\rk(A)')} is the number of pivots in ${math('\\rref(A)')}.</p>
    <p>${ref('Definition 2.9 · p. 19')} &nbsp; ${ref('Definition 2.11 · p. 20')}</p>
  </details>`;
}
function edit() {
  clearTimeout(timer);
  playing = false;
  reduction = null;
  root.innerHTML = `<div class="matrix-editor"></div>${instructions()}`;
  mountInput(get('.matrix-editor'),input,()=>{
    const result = reduceMatrix(input.entries,{example10:true});
    reduction = result;
    position = 0;
    playing = result.steps.length > 0;
    showPlayer();
    scrollTo(0,0);
  });
}

function explain(step) {
  const {source,target,kind,factor} = step;
  const i = source+1, j = target+1;
  if (kind==='R3') return `Interchange rows ${i} and ${j} to put a nonzero entry in the pivot position.`;
  if (kind==='R2') return `Multiply row ${j} by ${math(texNumber(factor))} to make its leading entry 1.`;
  const col = step.before[source].findIndex(n => n!=='0');
  if (factor==='-1') return `Subtract row ${i} from row ${j} to clear the entry in column ${col+1}.`;
  if (factor==='1') return `Add row ${i} to row ${j} to clear the entry in column ${col+1}.`;
  const f = math(texNumber(factor));
  return `Add ${f} times row ${i} to row ${j} to clear the entry in column ${col+1}.`;
}

function diagram(step) {
  const augmented = input.augmented;
  return `<div class="operation-pair">
    <div class="matrix-view">${matrixMarkup(step.before,{step,augmented})}</div>
    <div class="similar">${math('\\sim')}</div>
    <div class="matrix-view changed">${matrixMarkup(step.after,{augmented})}</div>
  </div>`;
}
function finalResult() {
  const {result,pivots,steps} = reduction;
  const n = result[0].length;
  const inconsistent = input.augmented && pivots.includes(n-1);
  const rank = pivots.length - Number(inconsistent);
  const rankFormula = input.augmented ? `\\rk(A)=${rank},\\quad\\rk(A\\mid b)=${pivots.length}` : `\\rk(A)=${rank}`;
  let conclusion = '';
  if (input.augmented) {
    const outcome = inconsistent ? 'has no solution because the last column contains a pivot' :
      rank===n-1 ? 'has a unique solution because every variable is a pivot variable' :
        'has infinitely many solutions because it is consistent and has a free variable';
    conclusion = `<p>${math('Ax=b')} ${outcome}.</p>`;
  }
  return `<div class="reduction-finish">
    <h2>${steps.length?'Row-reduced echelon form':'Already in row-reduced echelon form'}</h2>
    <div class="final-form">
      ${rref()} ${math('=')}
      <div class="matrix-view">${matrixMarkup(result,{augmented:input.augmented})}</div>
    </div>
    <div class="rank-display">${math(rankFormula)}</div>
    <p>${pivots.length ? 'Pivot column'+(pivots.length>1?'s':'')+(input.augmented ? ' of '+math('(A\\mid b)') : '')+' · '+pivots.map(i=>i+1).join(', ') : 'There are no pivots.'}</p>
    ${conclusion}
    <div class="source-line">${ref('Definition 2.9 · p. 19')} ${ref('Definition 2.11 · p. 20')}
      ${input.augmented ? ref('Proposition 2.12 · p. 21') : ''}</div>
  </div>`;
}

function showPlayer() {
  const count = reduction.steps.length;
  root.innerHTML = `<div class="reduction-player">
    <div class="row reduction-heading">
      <h1 tabindex="-1">Row reduction</h1>
      <button class="link" data-play="edit">${icon('write',16)} Edit matrix</button>
    </div>
    ${count ? `<div class="row play-row">
      <b class="play-index"></b>
      <input type="range" min="0" max="${count}" aria-label="Row operation">
      <button class="link" data-play="end">Result ${icon('right',16)}</button>
    </div>`:''}
    ${reduction.printedOrder ? `<div class="order-note">${ref('Example 10 · p. 19')} scales the second pivot last.</div>` : ''}
    <section class="play-stage" aria-live="polite" aria-atomic="true"></section>
    ${count ? `<div class="player-buttons">
      <button data-play="back" class="secondary" aria-label="Previous step">${icon('right',18)} Back</button>
      <button data-play="play" class="primary"></button>
      <button data-play="next" class="secondary" aria-label="Next step">Next ${icon('right',18)}</button>
    </div>
    <div class="row speed">
      <label>Seconds per step <select aria-label="Seconds per step">${[2,3,5,8,12].map(n=>`<option value="${n*1000}" ${delay===n*1000?'selected':''}>${n} s</option>`).join('')}</select></label>
      <button class="link" data-play="all">${icon('layers',17)} All steps</button>
    </div>`:''}
  </div>
  <div class="all-steps" hidden></div>${instructions()}`;
  if (count) {
    get('.play-row input').oninput = e => go(+e.target.value);
    get('.speed select').onchange = e => {
      delay = +e.target.value;
      schedule();
    };
    get('.player-buttons').onkeydown = e => {
      if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
        e.preventDefault();
        go(position+(e.key==='ArrowLeft' ? -1 : 1));
      }
    };
  }
  refresh();
}

// Fit side by side when both matrices remain legible. Stack wide pairs on
// phones. Very large fractions scroll inside their own matrix viewport.
function layoutPairs() {
  if (!root?.isConnected || !reduction) return;
  for (const pair of root.querySelectorAll('.operation-pair')) {
    if (!pair.offsetWidth) continue;
    pair.style.removeProperty('font-size');
    const width = [...pair.querySelectorAll('.la-matrix')].reduce((n,m)=>n+m.offsetWidth,0);
    const size = parseFloat(getComputedStyle(pair).fontSize);
    const available = pair.clientWidth;
    const fit = Math.floor(size * available/(width + 2.4*size));
    const stack = fit < 16;
    pair.classList.toggle('stacked',stack);
    if (!stack && fit < size) pair.style.fontSize = fit+'px';
  }
}

function refresh() {
  const {steps} = reduction;
  const step = steps[position];
  if (!step) playing = false;
  if (steps.length) {
    get('.play-index').textContent = step ? `Step ${position+1} of ${steps.length}` : `${steps.length} / ${steps.length}`;
    get('.play-row input').value = position;
    get('.play-row input').setAttribute('aria-valuetext',get('.play-index').textContent);
    get('[data-play="end"]').disabled = !step;
    get('[data-play="back"]').disabled = !position;
    get('[data-play="next"]').disabled = !step;
  }
  get('.play-stage').innerHTML = step ? `<div class="operation-label">
      <span>(${step.kind})</span> ${step.phase==='Downwards'?'I. Downwards':'II. Upwards'}
    </div>
    <p class="explanation">${explain(step)}</p>
    ${diagram(step)}` : finalResult();
  layoutPairs();
  document.fonts.ready.then(layoutPairs);
  schedule();
}

function schedule() {
  clearTimeout(timer);
  const button = get('[data-play="play"]');
  if (!button) return;
  const finished = position===reduction.steps.length;
  button.innerHTML = finished ? icon('repeat',17)+' Replay' : playing ? icon('pause',16)+' Pause' : icon('play',16)+' Play';
  if (playing) timer = setTimeout(()=>go(position+1,true), delay);
}

function go(index, auto=false) {
  position = Math.max(0,Math.min(reduction.steps.length,index));
  playing = auto;
  refresh();
}

function allSteps(button) {
  const list = get('.all-steps');
  list.hidden = !list.hidden;
  button.innerHTML = icon('layers',17)+(list.hidden?' All steps':' Hide steps');
  button.setAttribute('aria-expanded',String(!list.hidden));
  if (list.hidden) return;
  playing = false;
  schedule();
  list.innerHTML = reduction.steps.map((step,i)=>`<section>
    <h3>${i+1}. (${step.kind}) ${step.phase}</h3><p>${explain(step)}</p>${diagram(step)}
  </section>`).join('')+finalResult();
  layoutPairs();
  document.fonts.ready.then(layoutPairs);
  list.scrollIntoView({block:'start'});
}

export function loadExample(number) {
  stopReduction();
  reduction = null;
  input.entries = lectureMatrix(number);
  input.augmented = true;
}

export function mountReduction(main) {
  main.innerHTML = '<article class="ticket reduction"></article>';
  root = main.firstElementChild;
  root.onclick = e => {
    if (playing && e.target.closest('summary')) {
      playing = false;
      schedule();
    }
    const button = e.target.closest('[data-play]');
    if (!button) return;
    switch (button.dataset.play) {
      case 'back': go(position-1); break;
      case 'next': go(position+1); break;
      case 'end': go(reduction.steps.length); break;
      case 'play':
        if (position===reduction.steps.length) go(0,true);
        else { playing = !playing; schedule(); }
        break;
      case 'all': allSteps(button); break;
      case 'edit': edit(); scrollTo(0,0); break;
    }
  };
  if (reduction) showPlayer();
  else edit();
}
export function stopReduction() {
  clearTimeout(timer);
  playing = false;
  root = null;
}
window.addEventListener('resize',layoutPairs);
document.addEventListener('visibilitychange',()=>{
  if (document.hidden && playing) {
    playing = false;
    schedule();
  }
});
