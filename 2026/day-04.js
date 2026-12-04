import { readFileSync } from 'node:fs';

const input = readFileSync('./day-04-input.txt', 'utf8').trimEnd();

function solve(input, part) {
  let sum = 0;
  const lines = part === 1 ? input.split('\n') : [input.split('\n').join('')];
  for (const line of lines) {
    outer: for (let len = 1; len <= line.length; len++) {
      const instr = Array.from({ length: len }, () => '?');
      for (let i = 0; i < line.length; i++) {
        if (instr[i % len] === '?') {
          instr[i % len] = line[i];
        }
        if (instr[i % len] !== line[i] && line[i] !== '?') {
          continue outer;
        }
      }
      sum += len;
      break;
    }
  }
  console.log(sum);
}
solve(input, 1);
solve(input, 2);
