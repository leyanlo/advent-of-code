import { readFileSync } from 'node:fs';

var input = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;
var input = readFileSync('./day-07-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   let queue = input.split('\n');
//   const map = {};
//   while (!map.SHOVEL) {
//     const nextQueue = [];
//     for (const line of queue) {
//       if (line.includes('is at')) {
//         const [name, x, y] = line.match(/([A-Z]+)|(-?\d+)/g);
//         map[name] = [+x, +y];
//       } else if (line.includes('is between')) {
//         const [name, a, b] = line.match(/([A-Z]+)/g);
//         if (map[a] && map[b]) {
//           map[name] = [(map[a][0] + map[b][0]) / 2, (map[a][1] + map[b][1]) / 2];
//         } else {
//           nextQueue.push(line);
//         }
//       } else if (line.includes('is +') || line.includes('is -')) {
//         const [name, dx, dy, fromName] = line.match(/([A-Z]+)|(-?\d+)/g);
//         if (map[fromName]) {
//           map[name] = [map[fromName][0] + +dx, map[fromName][1] + +dy];
//         } else {
//           nextQueue.push(line);
//         }
//       }
//     }
//     queue = nextQueue;
//   }
//   console.log(map.SHOVEL.join())
// }
// solve(input);

function solve(input) {
  const uses = {};
  for (const line of input.split('\n')) {
    const [name, ...others] = line.match(/[A-Z]+/g);
    const terms = { [name]: line.includes(' is between ') ? 2 : 1 };
    for (const other of others) {
      terms[other] = (terms[other] ?? 0) - 1;
    }
    const [dx, dy] = line.match(/-?\d+/g)?.map(Number) ?? [0, 0];
    const clue = { terms, dx, dy };
    for (const landmark of Object.keys(terms)) {
      (uses[landmark] ??= new Set()).add(clue);
    }
  }

  // X equals the accumulated offset plus the landmarks still needed.
  const needed = { X: 1 };
  const answer = [0, 0];
  const queue = Object.keys(uses).filter((name) => uses[name].size === 1);
  for (const name of queue) {
    const [clue] = uses[name];
    if (!clue) continue; // Another landmark already consumed this clue.

    const weight = (needed[name] ?? 0) / clue.terms[name];
    answer[0] += weight * clue.dx;
    answer[1] += weight * clue.dy;
    for (const [landmark, coefficient] of Object.entries(clue.terms)) {
      needed[landmark] = (needed[landmark] ?? 0) - weight * coefficient;
      uses[landmark].delete(clue);
      if (uses[landmark].size === 1) queue.push(landmark);
    }
  }

  console.log(answer);
}
solve(input);
