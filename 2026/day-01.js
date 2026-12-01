import { readFileSync } from 'node:fs';

var input = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
var input = readFileSync('./day-01-input.txt', 'utf8').trimEnd();

function solve(input) {
  const counts = {};
  for (const line of input.split('\n')) {
    counts[line] ??= 0;
    counts[line]++;
  }
  console.log(counts);
  console.log(Object.entries(counts));
  const sorted = Object.entries(counts).sort(([, a], [, b]) => a - b);
  // const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a);
  console.log(sorted);
  console.log(
    sorted
      .slice(0, 3)
      .map(([id]) => +id)
      .reduce((acc, n) => acc * n, 1)
  );
}
solve(input);
