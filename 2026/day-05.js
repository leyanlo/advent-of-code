import { readFileSync } from 'node:fs';

var input = `[9] [*9] [/2] [1->9] [oct] [bksp]`;
var input = readFileSync('./day-05-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   const btns = input.split(' ');
//   const calc = { '': 0 };
//   let queue = [''];
//   for (let i = 0; i < 3; i++) {
//     const nextQueue = new Set();
//     for (const seq of queue) {
//       for (let btn of btns) {
//         if (/\[\d]/.test(btn)) {
//           const num = parseInt(btn[1]);
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = parseInt('' + calc[seq] + num);
//         } else if (/\[\*\d]/.test(btn)) {
//           const num = parseInt(btn[2]);
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = calc[seq] * num;
//         } else if (/\[\/\d]/.test(btn)) {
//           const num = parseInt(btn[2]);
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = Math.floor(calc[seq] / num);
//         } else if (/\[\d->\d]/.test(btn)) {
//           const [from, to] = btn.slice(1, -1).split('->').map(Number);
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = parseInt(('' + calc[seq]).replaceAll(from, to));
//         } else if (btn === '[oct]') {
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = parseInt(calc[seq].toString(8));
//         } else if (btn === '[bksp]') {
//           nextQueue.add(seq + btn);
//           calc[seq + btn] = parseInt(('' + calc[seq]).slice(0, -1) || '0');
//         }
//       }
//     }
//     queue = Array.from(nextQueue);
//   }
//   console.log(calc)
//   console.log(Object.values(calc));
//   console.log([...new Set(Object.values(calc))].sort((a,b)=> a-b));
//   console.log([...new Set(Object.values(calc))].reduce((acc, n) => acc + n, 0));
// }
// solve(input);

function solve(input) {
  console.log(input);
  const btns = input.split(' ');
  const calc = { '': 0 };
  let queue = [''];
  const seen = new Set();
  for (let i = 0; i < 1000; i++) {
    const nextQueue = new Set();
    for (const seq of queue) {
      for (let btn of btns) {
        if (/\[\d]/.test(btn)) {
          const num = parseInt(btn[1]);
          const nextCalc = parseInt('' + calc[seq] + num);
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        } else if (/\[\*\d]/.test(btn)) {
          const num = parseInt(btn[2]);
          const nextCalc = calc[seq] * num;
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        } else if (/\[\/\d]/.test(btn)) {
          const num = parseInt(btn[2]);
          const nextCalc = Math.floor(calc[seq] / num);
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        } else if (/\[\d->\d]/.test(btn)) {
          const [from, to] = btn.slice(1, -1).split('->').map(Number);
          const nextCalc = parseInt(('' + calc[seq]).replaceAll(from, to));
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        } else if (btn === '[oct]') {
          const nextCalc = parseInt(calc[seq].toString(8));
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        } else if (btn === '[bksp]') {
          const nextCalc = parseInt(('' + calc[seq]).slice(0, -1) || '0');
          if (nextCalc > 9999 || seen.has(nextCalc)) continue;
          seen.add(nextCalc)
          calc[seq + btn] = nextCalc;
          nextQueue.add(seq + btn);
        }
      }
    }
    queue = Array.from(nextQueue);
  }
  console.log(calc)
  console.log(Object.values(calc));
  console.log([...new Set(Object.values(calc))].sort((a,b)=> a-b));
  console.log([...new Set(Object.values(calc))].reduce((acc, n) => acc + n, 0));
}
solve(input);
