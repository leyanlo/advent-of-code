import { readFileSync } from 'node:fs';

const input = readFileSync('./day-06-input.txt', 'utf8').trimEnd();

function solve1(input) {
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

  const corners = Object.entries(map)
    .filter((entry) => entry[1].length === 2)
    .map((entry) => +entry[0]);

  let queue = corners;
  const seen = new Set(queue);
  while (queue.length > 1) {
    const nextQueue = new Set();
    for (const node of queue) {
      for (const neighbor of map[node]) {
        if (seen.has(neighbor)) continue;
        seen.add(neighbor);
        nextQueue.add(neighbor);
      }
    }
    queue = [...nextQueue];
  }
  console.log(queue[0]);
}
solve1(input);

const ANCHORS = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
};

const TARGET = 2026;

function solve2(input) {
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

  const corners = Object.entries(map)
    .filter((entry) => entry[1].length === 2)
    .map((entry) => +entry[0]);

  const findThings = (queue) => {
    const seen = new Set(queue);
    let i = 0;
    while (queue.length) {
      const nextQueue = new Set();
      for (const node of queue) {
        if (node === TARGET) {
          console.log('found target', node, i);
        } else if (node in ANCHORS) {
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
  };
  findThings([corners[0]]);
  findThings([corners[1]]);
}
solve2(input);
