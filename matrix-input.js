import {lectureMatrix} from './reduction.js';
import {icon} from './icons.js';

const maxLength = 18;
const keys = [
  ['1'], ['2'], ['3'], ['⌫', 'Backspace'],
  ['4'], ['5'], ['6'], ['±', 'Toggle minus sign'],
  ['7'], ['8'], ['9'], ['/', 'Fraction bar'],
  ['.', 'Decimal point'], ['0'], ['Next'], ['Done']
];

function stepper(name) {
  const unit = name === 'Rows' ? 'row' : 'column';
  return `<div class="mi-size">
    <span>${name}</span>
    <div class="mi-step">
      <button type="button" aria-label="Remove ${unit}">−</button>
      <output aria-label="${name}"></output>
      <button type="button" aria-label="Add ${unit}">+</button>
    </div>
  </div>`;
}

export function mountInput(parent, state, onReduce) {
  const panel = document.createElement('section');
  panel.className = 'matrix-input';
  panel.innerHTML = `
    <h1 tabindex="-1">Row reduction</h1>
    <p class="muted">Tap a cell to enter an integer, decimal or fraction.</p>
    <div class="mi-sizes">${stepper('Rows')}${stepper('Columns')}</div>
    <div class="mi-window">
      <div class="mi-array" role="group" aria-label="Matrix entries"></div>
    </div>
    <p class="mi-error" role="alert"></p>
    <div class="mi-options">
      <label><input type="checkbox">Augmented matrix</label>
      <button type="button" class="link">${icon('repeat',17)} Clear</button>
    </div>
    <div class="mi-actions">
      <button type="button" class="link" title="Load Example 10 from page 19" aria-label="Load Example 10 from page 19">
        ${icon('bank',18)} Example 10<span> · p. 19</span>
      </button>
      <button type="button" class="primary">Bring to rref ${icon('arrow',18)}</button>
    </div>
    <div class="mi-pad" role="group" aria-label="Numeric keypad" hidden>
      <div class="mi-value"><span></span><strong></strong></div>
      ${keys.map(([key,label])=>`<button type="button" aria-label="${label || key}" tabindex="-1">${key}</button>`).join('')}
    </div>`;
  parent.append(panel);
  const get = selector => panel.querySelector(selector);
  const grid = get('.mi-array'), viewport = get('.mi-window'), pad = get('.mi-pad');
  const error = get('.mi-error'), augmented = get('.mi-options input');
  const clear = get('.mi-options button'), example = get('.mi-actions .link');
  const reduce = get('.primary');
  const sizes = Array.from(panel.querySelectorAll('.mi-step'));
  let active = null;

  function clearError() {
    error.textContent = '';
    grid.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
  }

  function closePad() {
    active?.classList.remove('mi-current');
    active = null;
    pad.hidden = true;
  }

  function showValue() {
    get('.mi-value strong').textContent = active.value || '0';
  }

  function openPad(cell) {
    active?.classList.remove('mi-current');
    active = cell;
    cell.classList.add('mi-current');
    pad.hidden = false;
    get('.mi-value span').textContent = cell.getAttribute('aria-label');
    showValue();
    cell.select();
    // Taller matrices can scroll independently above the controls on a phone.
    const field = cell.getBoundingClientRect(), frame = viewport.getBoundingClientRect();
    if (field.top < frame.top) viewport.scrollTop += field.top - frame.top - 4;
    if (field.bottom > frame.bottom) viewport.scrollTop += field.bottom - frame.bottom + 4;
    const top = document.querySelector('header')?.getBoundingClientRect().bottom || 0;
    const overflow = pad.getBoundingClientRect().bottom - window.innerHeight + 8;
    if (overflow > 0) window.scrollBy(0, overflow);
    else if (frame.top < top) window.scrollBy(0, frame.top - top - 8);
  }

  function move(index) {
    const cell = grid.children[index];
    if (cell) cell.focus({preventScroll:true});
  }

  function finish() {
    closePad();
    reduce.focus();
  }

  function next() {
    const index = Number(active.dataset.index) + 1;
    if (index < grid.childElementCount) move(index);
    else finish();
  }

  function press(key) {
    if (!active) return;
    if (key === 'Done') return finish();
    if (key === 'Next') return next();
    const value = active.value;
    const start = active.selectionStart, end = active.selectionEnd;
    const selected = start === 0 && end === value.length;
    if (key === '±') {
      const negative = /^[-−－]/.test(value);
      if (!negative && value.length === maxLength) return;
      active.value = negative ? value.slice(1) : '-' + value.replace(/^\+/, '');
      if (selected) active.setSelectionRange(negative ? 0 : 1, active.value.length);
    } else if (key === '⌫') {
      active.setRangeText('', start === end ? Math.max(0,start-1) : start, end, 'end');
    } else {
      if (key === '.' && (selected || !value || value === '-')) key = '0.';
      if (value.length - (end-start) + key.length > maxLength) return;
      active.setRangeText(key, start, end, 'end');
    }
    active.dispatchEvent(new Event('input', {bubbles:true}));
  }

  for (const button of pad.querySelectorAll('button')) {
    // Keep the cell focused and preserve its selection while using the keypad.
    button.onpointerdown = event => event.preventDefault();
    button.onclick = () => press(button.textContent);
  }

  function renderGrid() {
    clearError();
    closePad();
    const rows = state.entries.length, cols = state.entries[0].length;
    for (const [dimension,step] of sizes.entries()) {
      const count = dimension === 0 ? rows : cols;
      step.querySelector('output').value = count;
      step.firstElementChild.disabled = count === 1;
      step.lastElementChild.disabled = count === (dimension === 0 ? 6 : 7);
    }
    augmented.checked = state.augmented;
    augmented.disabled = cols === 1;
    grid.classList.toggle('mi-augmented', state.augmented);
    grid.style.setProperty('--cols', cols);
    grid.replaceChildren();

    state.entries.forEach((row, i) => row.forEach((value, j) => {
      const cell = document.createElement('input');
      const index = i*cols+j;
      cell.type = 'text';
      cell.inputMode = 'none';
      cell.autocomplete = 'off';
      cell.spellcheck = false;
      cell.maxLength = maxLength;
      cell.value = value;
      cell.dataset.index = index;
      cell.setAttribute('aria-label', `Row ${i+1}, column ${j+1}`);
      if (j === cols-1) cell.className = 'mi-last';
      cell.onfocus = () => openPad(cell);
      cell.onclick = () => cell.select();
      cell.oninput = () => {
        clearError();
        state.entries[i][j] = cell.value || '0';
        if (active === cell) showValue();
      };
      cell.onblur = () => { if (!cell.value) cell.value = '0'; };
      cell.onkeydown = event => {
        if (event.altKey || event.metaKey || event.ctrlKey || event.isComposing) return;
        switch (event.key) {
          case 'Enter': case ' ': next(); break;
          case 'Escape': finish(); break;
          case 'ArrowUp': move(index-cols); break;
          case 'ArrowDown': move(index+cols); break;
          case 'ArrowLeft': move(index-1); break;
          case 'ArrowRight': move(index+1); break;
          case 'Tab':
            if ((!event.shiftKey && index === rows*cols-1) || (event.shiftKey && index === 0)) closePad();
            return;
          default: return;
        }
        event.preventDefault();
      };
      grid.append(cell);
    }));
  }

  function resize(dimension, step) {
    const matrix = state.entries;
    if (dimension === 0) {
      if (step > 0) matrix.push(matrix[0].map(() => '0'));
      else matrix.pop();
    } else {
      if (matrix[0].length === 2 && step < 0) state.augmented = false;
      // Keep an augmented right-hand side at the end as variables are added.
      for (const row of matrix) {
        const end = row.length - Number(state.augmented);
        if (step > 0) row.splice(end, 0, '0');
        else row.splice(end-1, 1);
      }
    }
    renderGrid();
  }

  sizes.forEach((step, dimension) => {
    step.firstElementChild.onclick = () => resize(dimension, -1);
    step.lastElementChild.onclick = () => resize(dimension, 1);
  });
  augmented.onchange = () => {
    state.augmented = augmented.checked;
    grid.classList.toggle('mi-augmented', state.augmented);
    closePad();
  };
  clear.onclick = () => {
    for (const row of state.entries) row.fill('0');
    renderGrid();
  };
  example.onclick = () => {
    state.entries = lectureMatrix(10);
    state.augmented = true;
    renderGrid();
  };
  reduce.onclick = () => {
    clearError();
    try {
      onReduce();
    } catch (err) {
      error.textContent = err.message || 'Check the matrix entries.';
      const cell = grid.children[err.row * state.entries[0].length + err.col];
      if (cell) {
        cell.setAttribute('aria-invalid', 'true');
        cell.focus({preventScroll:true});
        cell.select();
      }
    }
  };
  renderGrid();
}
