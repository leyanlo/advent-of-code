import { readFileSync } from 'node:fs';

const input = readFileSync('./day-05-input.txt', 'utf8').trimEnd();

function solve(input, part) {
  const btns = input.split(' ');
  const calc = { '': 0 };
  let queue = [''];
  const seen = new Set();
  for (let i = 0; i < (part === 1 ? 3 : 100); i++) {
    const nextQueue = new Set();
    for (const seq of queue) {
      for (let btn of btns) {
        let nextCalc;
        if (/\[\d]/.test(btn)) {
          const n = +btn[1];
          nextCalc = +('' + calc[seq] + n);
        } else if (/\[\*\d]/.test(btn)) {
          const n = +btn[2];
          nextCalc = calc[seq] * n;
        } else if (/\[\/\d]/.test(btn)) {
          const n = +btn[2];
          nextCalc = ~~(calc[seq] / n);
        } else if (/\[\d->\d]/.test(btn)) {
          const [from, to] = btn.slice(1, -1).split('->').map(Number);
          nextCalc = +('' + calc[seq]).replaceAll(from, to);
        } else if (btn === '[oct]') {
          nextCalc = +calc[seq].toString(8);
        } else if (btn === '[bksp]') {
          nextCalc = +(('' + calc[seq]).slice(0, -1) || '0');
        }
        if (nextCalc > 9999 || seen.has(nextCalc)) continue;
        seen.add(nextCalc);
        calc[seq + btn] = nextCalc;
        nextQueue.add(seq + btn);
      }
    }
    queue = Array.from(nextQueue);
  }
  console.log(
    [...new Set(Object.values(calc))].reduce((acc, n) => acc + n, 0)
  );
}
solve(input, 1);
solve(input, 2);
