import { readFileSync } from 'node:fs';

var input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;
var input = readFileSync('./day-06-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   const map = {};
//   for (const line of input.split('\n')) {
//     const [a, ...rest] = line.match(/\d+/g).map(Number);
//     map[a] ??= [];
//     map[a].push(...rest);
//     for (const b of rest) {
//       map[b] ??= [];
//       map[b].push(a);
//     }
//   }
//   console.log(map);
//
//   const corners = Object.entries(map)
//     .filter((entry) => entry[1].length === 2)
//     .map((entry) => +entry[0]);
//   console.log(corners);
//
//   let queue = corners;
//   const seen = new Set(queue);
//   while (queue.length > 1) {
//     const nextQueue = new Set();
//     for (const node of queue) {
//       for (const neighbor of map[node]) {
//         if (seen.has(neighbor)) continue;
//         seen.add(neighbor);
//         nextQueue.add(neighbor);
//       }
//     }
//     queue = [...nextQueue];
//   }
//   console.log(...queue);
// }
// solve(input);

// const anchors = {
//   1: [11, 20],
//   2: [10, 22],
//   3: [12, 20],
// };
//
// const target = 7;
const anchors = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
};

const target = 2026;

function solve(input) {
  console.log(input);
  const map = {};
  for (const line of input.split('\n')) {
    const [a, ...rest] = line.match(/\d+/g).map(Number);
    map[a] ??= [];
    map[a].push(...rest);
    for (const b of rest) {
      map[b] ??= [];
      map[b].push(a);
    }
  }
  console.log(map);

  const corners = Object.entries(map)
    .filter((entry) => entry[1].length === 2)
    .map((entry) => +entry[0]);
  console.log(corners);

  let queue = [corners[ 2]];
  const seen = new Set(queue);
  let i = 0;
  while (queue.length) {
    const nextQueue = new Set();
    for (const node of queue) {
      if (node === target) {
        console.log('found', node, i);
      } else if (node in anchors) {
        console.log('found anchor', node, i);
      }

      for (const neighbor of map[node]) {
        if (seen.has(neighbor)) continue;

        seen.add(neighbor);
        nextQueue.add(neighbor);
      }
    }
    queue = [...nextQueue];
    i++;
  }
  console.log(...queue);
}
solve(input);
