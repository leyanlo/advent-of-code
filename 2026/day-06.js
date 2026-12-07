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

const anchors = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
};

const target = 2026;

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

  // distance maps from each corner
  const allCornerDists = corners.map((corner) => {
    const dists = { [corner]: 0 };
    const queue = [corner];
    for (const node of queue) {
      for (const neighbor of map[node]) {
        if (neighbor in dists) continue;
        dists[neighbor] = dists[node] + 1;
        queue.push(neighbor);
      }
    }
    return dists;
  });

  function diagonalAtTarget(diagonal) {
    for (const cornerDists of allCornerDists) {
      const values = Object.entries(anchors).map(([id, [x, y]]) => {
        return diagonal(x, y) + cornerDists[target] - cornerDists[id];
      });
      if (new Set(values).size === 1) return values[0];
    }
  }

  const sum = diagonalAtTarget((x, y) => x + y); // slope -1
  const diff = diagonalAtTarget((x, y) => x - y); // slope +1
  const x = (sum + diff) / 2;
  const y = (sum - diff) / 2;
  console.log([x, y].join());
}
solve2(input);
