import { readFileSync } from 'node:fs';

const input = readFileSync('./day-01-input.txt', 'utf8').trimEnd();

function solve(input, part) {
  const counts = {};
  for (const line of input.split('\n')) {
    counts[line] ??= 0;
    counts[line]++;
  }
  const sorted = Object.entries(counts).sort(([, a], [, b]) =>
    part === 1 ? b - a : a - b
  );
  console.log(
    sorted
      .slice(0, 3)
      .map(([id]) => +id)
      .reduce((acc, n) => acc * n)
  );
}
solve(input, 1);
solve(input, 2);
