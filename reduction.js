// Rational pairs always have a positive denominator and no common factor.
function rational(n, d = 1n) {
  if (d === 0n) throw new RangeError('The denominator cannot be zero.');
  if (d < 0n) return rational(-n, -d);
  let a = n < 0n ? -n : n, b = d;
  while (b) [a, b] = [b, a % b];
  return [n / a, d / a];
}

const add = ([a,b], [c,d]) => rational(a*d + b*c, b*d);
const multiply = ([a,b], [c,d]) => rational(a*c, b*d);
const inverse = ([n,d]) => rational(d, n);
const negative = ([n,d]) => [-n, d];
const asString = ([n,d]) => d === 1n ? String(n) : n + '/' + d;

function parse(value) {
  // Accept exact integer literals in presets as well as text from the grid.
  if (Number.isSafeInteger(value)) return rational(BigInt(value));
  const s = typeof value === 'string' ? value.trim()
    .replace(/[０-９＋－．／]/g, c => c.normalize('NFKC')).replaceAll('−', '-').replaceAll('⁄', '/') : '';
  const fraction = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
  if (fraction) return rational(BigInt(fraction[1]), BigInt(fraction[2]));
  if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)) {
    const [whole, digits = ''] = s.split('.');
    return rational(BigInt(whole + digits), 10n ** BigInt(digits.length));
  }
  throw new TypeError('Enter an integer, a fraction such as −2/3, or a decimal.');
}

function readMatrix(entries) {
  if (!Array.isArray(entries) || !entries.length || entries.length > 6) {
    throw new RangeError('Use between 1 and 6 rows.');
  }
  const width = entries[0]?.length;
  if (!Array.isArray(entries[0]) || width < 1 || width > 7) {
    throw new RangeError('Use between 1 and 7 columns.');
  }
  return Array.from(entries, (cells, row) => {
    if (!Array.isArray(cells) || cells.length !== width) {
      throw new RangeError('Each row must have the same number of columns.');
    }
    return Array.from(cells, (value, col) => {
      try {
        return parse(value);
      } catch (error) {
        error.message = 'Row ' + (row+1) + ', column ' + (col+1) + '. ' + error.message;
        throw Object.assign(error, {row, col});
      }
    });
  });
}

export function texNumber(s) {
  const [n, d] = s.split('/');
  if (!d) return n;
  const sign = n.startsWith('-') ? '-' : '';
  return sign + '\\frac{' + n.slice(sign.length) + '}{' + d + '}';
}

const lectureMatrices = {
  4: [[0,0,-1,1,0], [1,1,1,-1,0], [1,1,-1,0,1]],
  10: [[1,2,3,1], [1,1,4,2]]
};
export function lectureMatrix(number) {
  return lectureMatrices[number].map(row=>row.map(String));
}
const example10Rows = lectureMatrix(10);

// Algorithm 1.4 (p. 11) with operations from Definition 2.6 (p. 18).
// An augmented column is reduced like any other column, including its pivots.
export function reduceMatrix(entries, {example10 = false} = {}) {
  const matrix = readMatrix(entries);
  const snapshot = () => matrix.map(row => row.map(asString));
  const initial = snapshot(), steps = [], pivots = [];
  let phase = 'Downwards';

  function apply(kind, source, target, factor = null) {
    const before = snapshot();
    if (kind === 'R3') {
      [matrix[source], matrix[target]] = [matrix[target], matrix[source]];
    } else {
      const scaled = matrix[source].map(x => multiply(x, factor));
      matrix[target] = kind === 'R2' ? scaled : scaled.map((x,j) => add(matrix[target][j], x));
    }
    steps.push({kind, source, target, factor: factor && asString(factor), phase, before, after: snapshot()});
  }

  // In Example 10 on p. 19, the second pivot is scaled after clearing above it.
  const printedOrder = example10 && initial.length === 2 && initial[0].length === 4
    && initial.every((row,i) => row.every((x,j) => x === example10Rows[i][j]));
  function normalize(row, col) {
    if (matrix[row][col][0] !== 1n || matrix[row][col][1] !== 1n) {
      apply('R2', row, row, inverse(matrix[row][col]));
    }
  }

  for (let col = 0; col < matrix[0].length && pivots.length < matrix.length; col++) {
    const row = pivots.length;
    let next = row;
    while (next < matrix.length && matrix[next][col][0] === 0n) next++;
    if (next === matrix.length) continue;
    if (next !== row) apply('R3', next, row);
    pivots.push(col);
    if (printedOrder && row === 1) continue;
    normalize(row, col);
    for (let i = row+1; i < matrix.length; i++) {
      if (matrix[i][col][0] !== 0n) apply('R1', row, i, negative(matrix[i][col]));
    }
  }

  phase = 'Upwards';
  for (let row = pivots.length-1; row >= 0; row--) {
    const col = pivots[row];
    const scale = inverse(matrix[row][col]);
    for (let i = row-1; i >= 0; i--) {
      if (matrix[i][col][0] !== 0n) apply('R1', row, i, multiply(negative(matrix[i][col]), scale));
    }
    if (printedOrder && row === 1) normalize(row, col);
  }
  return {initial, steps, result: snapshot(), pivots, printedOrder};
}
