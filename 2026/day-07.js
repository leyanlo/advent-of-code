import { readFileSync } from 'node:fs';

const input = readFileSync('./day-07-input.txt', 'utf8').trimEnd();

function solve(input, part) {
  const uses = {};
  for (const line of input.split('\n')) {
    const [name, ...others] = line.match(/[A-Z]+/g);
    const terms = {
      [name]: others.length === 2 ? 2 : 1,
    };
    for (const other of others) {
      terms[other] = -1;
    }
    const [dx, dy] = line.match(/-?\d+/g)?.map(Number) ?? [0, 0];
    const clue = { terms, dx, dy };
    for (const landmark of Object.keys(terms)) {
      (uses[landmark] ??= new Set()).add(clue);
    }
  }

  const needed = {
    [part === 1 ? 'SHOVEL' : 'X']: 1,
  };
  const answer = [0, 0];
  const queue = Object.keys(uses).filter((name) => uses[name].size === 1);
  for (const name of queue) {
    const [clue] = uses[name];
    if (!clue) continue;

    const weight = (needed[name] ?? 0) / clue.terms[name];
    answer[0] += weight * clue.dx;
    answer[1] += weight * clue.dy;
    for (const [landmark, coefficient] of Object.entries(clue.terms)) {
      needed[landmark] = (needed[landmark] ?? 0) - weight * coefficient;
      uses[landmark].delete(clue);
      if (uses[landmark].size === 1) queue.push(landmark);
    }
  }

  console.log(answer.join());
}
solve(input, 1);
solve(input, 2);
