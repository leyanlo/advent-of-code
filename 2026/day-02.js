import { readFileSync } from 'node:fs';

const input = readFileSync('./day-02-input.txt', 'utf8').trimEnd();

const colors = 'roygbv';
const optimal = 'rvbgyo';

function solve(input, part) {
  if (part === 2) {
    input = input
      .split('')
      .sort((a, b) => optimal.indexOf(a) - optimal.indexOf(b))
      .join('');
  }

  let pos = 0;
  let dist = 0;
  for (const char of input) {
    const i = colors.indexOf(char);
    dist += ((i - pos + 5) % 6) + 1;
    pos = i;
  }
  console.log(dist);
}
solve(input, 1);
solve(input, 2);
