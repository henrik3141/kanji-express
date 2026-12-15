import test from 'node:test';
import assert from 'node:assert/strict';
import {lectureMatrix, reduceMatrix, texNumber} from '../reduction.js';

const example10 = [['1','2','3','1'], ['1','1','4','2']];

test('page 19, Example 10 clears above the second pivot before scaling', () => {
  const printed = reduceMatrix(example10, {example10:true});
  assert.deepEqual(printed.pivots, [0,1]);
  assert.deepEqual(printed.steps.map(s => [s.kind,s.source,s.target,s.factor,s.phase]), [
    ['R1',0,1,'-1','Downwards'], ['R1',1,0,'2','Upwards'], ['R2',1,1,'-1','Upwards']
  ]);
  assert.deepEqual(printed.steps.map(s => s.after), [
    [['1','2','3','1'], ['0','-1','1','1']],
    [['1','0','5','3'], ['0','-1','1','1']],
    [['1','0','5','3'], ['0','1','-1','-1']]
  ]);
  const general = reduceMatrix(example10);
  assert.deepEqual(general.steps.map(s => s.kind), ['R1','R2','R1']);
  assert.deepEqual(general.result, printed.result);
  const other = [['1','2','3','1'], ['1','1','4','3']];
  assert.deepEqual(reduceMatrix(other, {example10:true}), reduceMatrix(other));
  replay(printed);
});

test('page 11, Example 4 exchanges rows, skips a free variable and works upwards', () => {
  const reduction = reduceMatrix([[0,0,-1,1,0], [1,1,1,-1,0], [1,1,-1,0,1]]);
  assert.deepEqual(reduction.pivots, [0,2,3]);
  assert.deepEqual(reduction.steps.map(s => s.kind), ['R3','R1','R2','R1','R2','R1','R1','R1']);
  assert.deepEqual(reduction.steps.map(s => s.phase), [
    ...Array(5).fill('Downwards'), ...Array(3).fill('Upwards')
  ]);
  assert.deepEqual(reduction.result, [
    ['1','1','0','0','0'], ['0','0','1','0','-1'], ['0','0','0','1','-1']
  ]);
  replay(reduction);
});

test('signed fractions and decimal strings remain exact beyond Number precision', () => {
  const inputs = [['−.50','+1.', ' 6 / -8 ', '−０．２', '-0', '9007199254740993', '.0000000000000000001']];
  const reduction = reduceMatrix(inputs);
  assert.deepEqual(reduction.initial, [
    ['-1/2','1','-3/4','-1/5','0','9007199254740993','1/10000000000000000000']
  ]);
  assert.deepEqual(reduction.result, [
    ['1','-2','3/2','2/5','0','-18014398509481986','-1/5000000000000000000']
  ]);
  assert.equal(texNumber('-3/2'), '-\\frac{3}{2}');
  assert.equal(texNumber('1/9'), '\\frac{1}{9}');
  assert.equal(texNumber('-11'), '-11');
  assert.equal(texNumber('0'), '0');
  replay(reduction);
});

test('invalid dimensions and invalid entries are rejected with useful locations', () => {
  for (const m of [null, [], [[]], [[1],[1,2]], Array(7).fill([0]), [Array(8).fill(0)]]) {
    assert.throws(() => reduceMatrix(m), RangeError);
  }
  for (const value of ['', ' ', 'x', '.', '1½', '1.2.3', '1/2/3', '1e-5', undefined, '1/0', '0/-00']) {
    assert.throws(() => reduceMatrix([[1,2,3],[4,5,value]]), error => {
      assert.equal(error.row, 1);
      assert.equal(error.col, 2);
      assert.match(error.message, /Row 2, column 3/);
      if (value === '1/0' || value === '0/-00') assert.match(error.message, /denominator/);
      return true;
    });
  }
});

test('zero, already reduced, dependent and inconsistent matrices', () => {
  assert.deepEqual(reduceMatrix([['0']]).pivots, []);
  assert.deepEqual(reduceMatrix([[1,0,3],[0,1,-2],[0,0,0]]).steps, []);
  assert.deepEqual(reduceMatrix([[0],[0],[-3]]).result, [['1'],['0'],['0']]);
  assert.deepEqual(reduceMatrix([[0,2,1],[0,6,3]]).result, [['0','1','1/2'],['0','0','0']]);
  assert.deepEqual(reduceMatrix([[1,2,3],[2,4,7]]).pivots, [0,2]);
});

function pair(s) {
  const [n,d = 1n] = s.split('/').map(BigInt);
  return [n,d];
}

// Verify each changed entry by clearing denominators, independently of the
// engine's arithmetic. Also check that there are no unexplained changes.
function replay({initial, steps, result, pivots}) {
  let previous = initial;
  for (const {kind, source, target, factor, before, after} of steps) {
    assert.deepEqual(before, previous);
    assert.notDeepEqual(before, after);
    if (kind === 'R3') {
      assert.equal(factor, null);
      const swapped = before.slice();
      [swapped[target], swapped[source]] = [swapped[source], swapped[target]];
      assert.deepEqual(after, swapped);
    } else {
      assert.ok(kind === 'R1' || kind === 'R2');
      assert.equal(source === target, kind === 'R2');
      const [f,g] = pair(factor);
      assert.notEqual(f, 0n);
      for (const [i,row] of after.entries()) {
        if (i !== target) {
          assert.deepEqual(row, before[i]);
          continue;
        }
        for (const [j,entry] of row.entries()) {
          const [a,b] = pair(before[source][j]);
          const [c,d] = kind === 'R1' ? pair(before[target][j]) : [0n,1n];
          const [x,y] = pair(entry);
          assert.equal(x*g*b*d, y*(f*a*d + g*b*c));
        }
      }
    }
    previous = after;
  }
  assert.deepEqual(result, previous);
  // Definition 2.9: ascending leading ones, zeroes elsewhere in each pivot
  // column, and all zero rows at the bottom.
  let last = -1;
  for (const [i,row] of result.entries()) {
    const col = row.findIndex(x => x !== '0');
    if (i >= pivots.length) {
      assert.equal(col, -1);
      continue;
    }
    assert.equal(col, pivots[i]);
    assert.ok(col > last);
    last = col;
    for (const [k,other] of result.entries()) assert.equal(other[col], k === i ? '1' : '0');
  }
}

test('replay rational matrices of every supported shape and verify row-reduced echelon form', () => {
  let seed = 2026;
  const next = () => (seed = seed * 16807 % 2147483647);
  for (let m = 1; m <= 6; m++) {
    for (let n = 1; n <= 7; n++) {
      const inputs = Array.from({length:m}, () =>
        Array.from({length:n}, () => (next()%11 - 5) + '/' + (next()%7 + 1)));
      const copy = structuredClone(inputs);
      const reduction = reduceMatrix(inputs);
      assert.deepEqual(inputs, copy);
      replay(reduction);
      assert.deepEqual(reduceMatrix(reduction.result).steps, []);
    }
  }
});

test('both lecture presets give independent editable copies', () => {
  assert.deepEqual(lectureMatrix(10), example10);
  const demo = lectureMatrix(4);
  assert.deepEqual(reduceMatrix(demo).result, [
    ['1','1','0','0','0'], ['0','0','1','0','-1'], ['0','0','0','1','-1']
  ]);
  demo[0][0] = '9';
  assert.equal(lectureMatrix(4)[0][0], '0');
});
