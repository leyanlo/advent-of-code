import { readFileSync } from 'node:fs';

import { init } from 'z3-solver';

const { Context, em } = await init();
const Z3 = Context('main');
const input = readFileSync('./day-07-input.txt', 'utf8').trimEnd();

function coordinates(name) {
  return ['x', 'y'].map((axis) => Z3.Real.const(`${name}_${axis}`));
}

async function solve(input, part) {
  const solver = new Z3.Solver();
  for (const line of input.split('\n')) {
    const [point, a, b] = line.match(/[A-Z]+/g).map(coordinates);
    const offset = line.match(/-?\d+/g)?.map(Number);

    for (const [axis, value] of point.entries()) {
      if (b) {
        solver.add(value.mul(2).eq(a[axis].add(b[axis])));
      } else if (a) {
        solver.add(value.eq(a[axis].add(offset[axis])));
      } else {
        solver.add(value.eq(offset[axis]));
      }
    }
  }

  await solver.check();
  const model = solver.model();
  const name = part === 1 ? 'SHOVEL' : 'X';
  const answer = coordinates(name).map((value) => {
    const coordinate = model.eval(value);
    return coordinate.asNumber();
  });

  console.log(answer.join());
}

try {
  await solve(input, 1);
  await solve(input, 2);
} finally {
  // https://github.com/Z3Prover/z3/issues/6701
  em.PThread.terminateAllThreads();
}
