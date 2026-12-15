import {typeset} from './math.js';
import {texNumber} from './reduction.js';

// A common pitch keeps row centres aligned even when a step introduces fractions.
const pitch = 1.6, diameter = 1.42;
const centre = row => (row + 0.5) * pitch;
function value(number) {
  const token = String(number);
  if (!/^-?\d+(?:\/[1-9]\d*)?$/.test(token)) throw new TypeError('Expected a reduced rational number.');
  return typeset('$' + texNumber(token) + '$');
}

// Like a tall TeX delimiter, extend the straight stem, keeping both tips curved.
function parenthesis(height, right = false) {
  const h = Math.round(height * 100), bend = Math.min(190, h / 2);
  const d = `M54 0H60 Q12 ${bend * .34} 12 ${bend}
    V${h-bend} Q12 ${h-bend * .34} 60 ${h}H54
    Q2 ${h-bend * .32} 2 ${h-bend} V${bend} Q2 ${bend * .32} 54 0Z`;
  return `<svg class="la-paren" viewBox="0 0 60 ${h}" aria-hidden="true">
    <path fill="currentColor" d="${d}"${right ? ' transform="translate(60 0) scale(-1 1)"' : ''}/></svg>`;
}

// In the notes the multiplier sits on the source row. A long multiplier
// extends the circle into a capsule. The elbow still starts at its centre.
function operation({kind, source, target, factor}) {
  const swap = kind === 'R3', scale = kind === 'R2';
  const start = centre(scale ? target : source), end = centre(target);
  const elbow = swap ? start : start + Math.sign(end - start) * diameter / 2;
  const arm = y => `<line x1="0" x2="100%" y1="${y}em" y2="${y}em"/>
    <svg x="100%" y="${y}em" width=".46em" height=".36em" viewBox="0 0 46 36" overflow="visible">
      <path d="M-32 -18 L14 0 L-32 18 L-23 0Z" fill="currentColor" stroke="none"/>
    </svg>`;
  return `<span class="la-operation la-${swap ? 'R3' : scale ? 'R2' : 'R1'}">
    ${swap ? '' : `<span class="la-factor" style="top:${start}em">${value(factor)}</span>`}
    ${scale ? '' : `<span class="la-elbow">
      <svg width="100%" height="100%" overflow="visible" stroke="currentColor" stroke-width=".058em" stroke-linecap="square">
        <line x1="0" x2="0" y1="${elbow}em" y2="${end}em"/>
        ${swap ? arm(start) : ''}${arm(end)}
      </svg>
    </span>`}
  </span>`;
}

function describeStep(step) {
  if (!step) return '';
  const {source, target, factor, kind} = step;
  if (kind === 'R3') return ` Exchange rows ${source+1} and ${target+1}.`;
  if (kind === 'R2') return ` Multiply row ${target+1} by ${factor}.`;
  return ` Add ${factor} times row ${source+1} to row ${target+1}.`;
}

/** Render a canonical rational matrix and, optionally, the current row operation. */
export function matrixMarkup(entries, {step, augmented = false} = {}) {
  const rows = entries.length, cols = entries[0].length, height = rows * pitch;
  const bar = augmented && cols > 1;
  const cells = entries.map(row => row.map((number, j) =>
    `<span class="la-cell${bar && j === cols-1 ? ' la-last' : ''}">${value(number)}</span>`
  ).join('')).join('');
  const description = entries.map((row, i) => `Row ${i+1}, ${row.join(', ')}`).join('. ');
  const label = `${rows} by ${cols} ${bar ? 'augmented ' : ''}matrix. ${description}.${describeStep(step)}`;
  return `<span class="la-matrix" role="img" aria-label="${label.replaceAll('&','&amp;').replaceAll('"','&quot;')}"
    style="--la-rows:${rows};--la-cols:${cols};--la-diameter:${diameter}em;height:${height}em">
    ${step ? operation(step) : ''}
    ${parenthesis(height)}
    <span class="la-entries">${cells}</span>
    ${parenthesis(height, true)}
  </span>`;
}
