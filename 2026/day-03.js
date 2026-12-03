import { readFileSync } from 'node:fs';

var input = `#...#
.....
.....
.....
#...#`;
var input = `#.###
.##.#
##.##
.#.#.
.##.#`;
var input = `#..#
.##.
.##.
#..#`;
var input = `#####
#####
#####
#####
#####`;
var input = `.#...
....#
.....
#....
...#.`;
var input = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;
var input = `#######
#######
#######
#######
#######
#######
#######`;
var input = readFileSync('./day-03-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   const grid = input.split('\n');
//   let count = 0;
//   for (let i = 0; i < grid.length - 1; i++) {
//     for (let j = 0; j < grid[i].length - 1; j++) {
//       if (grid[i][j] === '#') {
//         for (let d = 1; d < grid[i].length - j; d++) {
//           if (
//             grid[i][j + d] === '#' &&
//             grid[i + d]?.[j] === '#' &&
//             grid[i + d]?.[j + d] === '#'
//           ) {
//             count++;
//           }
//         }
//       }
//     }
//   }
//   console.log(count);
// }
// solve(input);

function solve(input) {
  console.log(input);
  const grid = input.split('\n');
  let count = 0;
  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[i].length - 1; j++) {
      if (grid[i][j] === '#') {
        for (
          let d = 1;
          d < Math.max(grid[i].length - j, grid.length - i);
          d++
        ) {
          for (let di = 0; di < d; di++) {
            const dj = d - di;
            if (
              grid[i + di]?.[j + dj] === '#' &&
              grid[i + di + dj]?.[j + dj - di] === '#' &&
              grid[i + dj]?.[j - di] === '#'
            ) {
              count++;
            }
          }
        }
      }
    }
  }
  console.log(count);
}
solve(input);
