import { readFileSync } from 'node:fs';

const input = readFileSync('./day-08-input.txt', 'utf8').trimEnd();

function charAt(chars, i) {
  while (i > chars.length) {
    const n = Math.ceil((-1 + Math.sqrt(1 - 8 * (chars.length - i))) / 2);
    const end = chars.length + (n * (n + 1)) / 2;
    i = n + (end - i);
  }
  return chars[i - 1];
}

function solve(input, part) {
  const lines = input.split('\n');
  const chars = lines[0].split(': ')[1];
  const start = +lines[1].split(': ')[1] + (part === 1 ? 0 : 100000000000000);
  const length = +lines[2].split(': ')[1];

  const pwd = Array.from({ length }, (_, i) => charAt(chars, start + i));
  console.log(pwd.join(''));
}
solve(input, 1);
solve(input, 2);
