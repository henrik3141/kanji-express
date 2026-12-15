// The SVG viewBox keeps the guide and the student's strokes aligned at any zoom.
export function tracePad(container, jp) {
  const letters = [...new Set(jp.match(/\p{Script=Han}/gu))];
  if (!letters.length || container.querySelector('.ke-trace')) return;

  const pad = document.createElement('section');
  pad.className = 'ke-trace';
  pad.setAttribute('aria-label', 'Handwriting practice');
  pad.innerHTML = `
    <style>
      .ke-trace {
        display: grid; justify-items: center; gap: 12px; padding: 14px 0 4px;
        font: 800 14px/1.4 Nunito, sans-serif; color: #172d39;
      }
      .ke-trace .ke-row {
        display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 7px;
      }
      .ke-trace button {
        background: #edf7f2; color: #085b48; font: inherit; border-radius: 12px;
        border: 0; padding: 0 12px; height: 40px; cursor: pointer;
      }
      .ke-trace button[lang="ja"] {
        font: 600 21px/1 Japanese, "Hiragino Sans", sans-serif; padding: 0; width: 40px;
      }
      .ke-trace button[aria-pressed="true"] { color: white; background: #085b48; }
      .ke-trace button:disabled { opacity: .48; cursor: default; }
      .ke-trace button:enabled:hover { box-shadow: inset 0 0 0 2px #085b48; }
      .ke-trace :focus-visible { outline: 2px solid #085b48; outline-offset: 2px; }
      .ke-trace label { display: flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 5px; cursor: pointer; }
      .ke-trace input[type="checkbox"] { width: 18px; height: 18px; margin: 0; accent-color: #085b48; }
      .ke-trace svg {
        display: block; width: min(100%, 232px); height: auto; aspect-ratio: 1;
        background: white; border-radius: 16px; box-shadow: 0 0 0 2px #bedbd0; overflow: hidden;
        cursor: crosshair; touch-action: none; user-select: none; -webkit-user-select: none;
      }
      .ke-trace text { font: 500 208px/1 Japanese, "Hiragino Sans", sans-serif; }
    </style>
    <div class="ke-row" role="group" aria-label="Choose a kanji"></div>
    <svg viewBox="0 0 256 256" role="img">
      <path d="M128 0V256 M0 128H256" stroke="#bedbd0" stroke-width="1.5" stroke-dasharray="6 6" />
      <text lang="ja" x="128" y="128" dominant-baseline="central" text-anchor="middle" fill="#085b48" opacity=".16"></text>
      <g fill="none" stroke="#172d39" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></g>
    </svg>
    <div class="ke-row">
      <label><input type="checkbox" checked>Guide</label>
      <button type="button" disabled>Undo</button>
      <button type="button" disabled>Clear</button>
    </div>`;
  const picker = pad.querySelector('[role="group"]');
  const board = pad.querySelector('svg');
  const glyph = board.querySelector('text');
  const ink = board.querySelector('g');
  const [undo, clear] = pad.querySelectorAll('button');
  const guide = pad.querySelector('input');
  const strokes = letters.map(() => []);
  let active = 0;
  let pointer = null;

  function update() {
    undo.disabled = clear.disabled = !strokes[active].length || pointer !== null;
  }

  function select(index) {
    if (pointer !== null) return;
    active = index;
    glyph.textContent = letters[index];
    board.setAttribute('aria-label', `Draw ${letters[index]} with your finger, mouse or pen`);
    ink.replaceChildren(...strokes[index]);
    Array.from(picker.children).forEach((btn, i) => btn.setAttribute('aria-pressed', i === index));
    update();
  }

  if (letters.length > 1) {
    for (const [index, letter] of letters.entries()) {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = 'ja';
      button.textContent = letter;
      button.onclick = () => select(index);
      picker.append(button);
    }
  } else picker.remove();

  guide.onchange = () => glyph.style.visibility = guide.checked ? 'visible' : 'hidden';
  undo.onclick = () => {
    strokes[active].pop().remove();
    update();
  };
  clear.onclick = () => {
    strokes[active].length = 0;
    ink.replaceChildren();
    update();
  };

  function draw(event) {
    const screen = board.createSVGPoint();
    screen.x = event.clientX;
    screen.y = event.clientY;
    const point = screen.matrixTransform(board.getScreenCTM().inverse());
    const points = ink.lastChild.points;
    const last = points.length && points.getItem(points.length - 1);
    if (last && Math.hypot(point.x - last.x, point.y - last.y) < 0.6) return;
    points.appendItem(point);
    // A short tap is a dot, even if the pointer never moves.
    if (!last) points.appendItem(point);
  }

  board.onpointerdown = event => {
    if (event.button !== 0 || pointer !== null) return;
    board.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    ink.append(document.createElementNS(board.namespaceURI, 'polyline'));
    draw(event);
    update();
  };
  board.onpointermove = event => {
    if (event.pointerId === pointer) draw(event);
  };
  board.onpointerup = event => {
    if (event.pointerId !== pointer) return;
    draw(event);
    strokes[active].push(ink.lastChild);
    pointer = null;
    update();
  };
  board.onpointercancel = board.onlostpointercapture = event => {
    if (event.pointerId !== pointer) return;
    ink.lastChild.remove();
    pointer = null;
    update();
  };

  select(0);
  container.append(pad);
}
