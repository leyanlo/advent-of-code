import { readFileSync } from 'node:fs';

import { Heap } from 'heap-js';

var input = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;
var input = readFileSync('./day-10-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   let product = 1;
//   for (let region of input.split('\n\n').map((region) => region.split('\n'))) {
//     console.log(region);
//     let robots = [];
//     for (let i = 0; i < region.length; i++) {
//       for (let j = 0; j < region[i].length; j++) {
//         if (region[i][j] === '@') {
//           robots.push([i, j]);
//         }
//       }
//     }
//     console.log(robots);
//
//     let sum = 0;
//     for (let [ri, rj] of robots) {
//       let queue = [[ri, rj, 0]];
//       let visited = new Set();
//       visited.add(`${ri},${rj}`);
//       let keys = new Set();
//       while (queue.length > 0) {
//         let [i, j, dist] = queue.shift();
//         if (region[i][j] === 'S') {
//           keys.add(dist);
//         }
//         for (let [di, dj] of [
//           [1, 0],
//           [-1, 0],
//           [0, 1],
//           [0, -1],
//         ]) {
//           let i2 = i + di;
//           let j2 = j + dj;
//           if (
//             i2 >= 0 &&
//             i2 < region.length &&
//             j2 >= 0 &&
//             j2 < region[i2].length &&
//             region[i2][j2] !== '#' &&
//             !visited.has(`${i2},${j2}`)
//           ) {
//             visited.add(`${i2},${j2}`);
//             queue.push([i2, j2, dist + 1]);
//           }
//         }
//       }
//       console.log(
//         `Robot at (${ri}, ${rj}) can reach keys at distances:`,
//         Array.from(keys).sort((a, b) => a - b)
//       );
//       sum += Array.from(keys).sort((a, b) => a - b)[0];
//     }
//     console.log(sum);
//     product *= sum;
//   }
//   console.log(product);
// }
// solve(input);

function solve(input) {
  console.log(input);
  let product = 1;
  for (let region of input.split('\n\n').map((region) => region.split('\n'))) {
    console.log(region);
    let robots = [];
    let distances = region.map((row) => Array(row.length).fill(Infinity));
    let cells = [];
    for (let i = 0; i < region.length; i++) {
      for (let j = 0; j < region[i].length; j++) {
        if (region[i][j] === '@') {
          robots.push([i, j]);
        } else if (region[i][j] === 'S') {
          distances[i][j] = 0;
          cells.push([i, j]);
        }
      }
    }
    console.log(robots);

    for (let [i, j] of cells) {
      for (let [i2, j2] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) {
        if (distances[i2]?.[j2] === Infinity && region[i2][j2] !== '#') {
          distances[i2][j2] = distances[i][j] + 1;
          cells.push([i2, j2]);
        }
      }
    }

    let queue = new Heap((a, b) => a[2] - b[2]);
    queue.push([robots, 0, 0]);
    let visited = new Set();
    console.log(visited);
    while (queue.length > 0) {
      let [robots, dist] = queue.pop();
      if (robots.every(([i, j]) => region[i][j] === 'S')) {
        console.log(dist)
        product *= dist;
        break;
      }

      if (visited.has(robots.map((robot) => robot.join()).join())) {
        continue;
      }
      visited.add(robots.map((robot) => robot.join()).join());

      for (let [di, dj] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nextRobots = robots.map(([ri, rj]) => {
          let i2 = ri + di;
          let j2 = rj + dj;
          return i2 >= 0 &&
            i2 < region.length &&
            j2 >= 0 &&
            j2 < region[i2].length &&
            region[i2][j2] !== '#'
            ? [i2, j2]
            : [ri, rj];
        });
        const remaining = Math.max(...nextRobots.map(([i, j]) => distances[i][j]));
        queue.push([nextRobots, dist + 1, dist + 1 + remaining]);
      }
    }
  }
  console.log(product);
}
solve(input);
