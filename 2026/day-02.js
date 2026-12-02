import { readFileSync } from 'node:fs';

// var input = `vvvvvv`;
var input = `roygbvroygbvroygbv`;
var input = readFileSync('./day-02-input.txt', 'utf8').trimEnd();

const colors = 'roygbv';

// function solve(input) {
//   let pos = 0;
//   let dist = 0;
//   console.log(input);
//   for (const char of input) {
//     const i = colors.indexOf(char);
//     if (i > pos) {
//       dist += i - pos;
//     } else if (i <= pos) {
//       dist += i - pos + 6;
//     }
//     pos = i;
//     console.log(char, i, pos, dist);
//   }
//   console.log(dist);
// }
// solve(input);

function solve(input) {
  const map = {};
  let count = 0;
  for (const char of input) {
    map[char] ??= 0;
    map[char]++;
    count++;
  }

  let pos = 0;
  while (!map[colors[pos]]) {
    pos++;
  }

  let color = colors[pos];
  let dist = 0;
  for (let i = 0; i < count; i++) {
    console.log(color);
    if (map[color]) {
      map[color]--;
      dist += 6;
      continue;
    }

    let nextPos = pos;
    for (let j = 0; j < 5; j++) {
      nextPos = (nextPos + 5) % 6;
      color = colors[nextPos];

      if (map[color]) {
        map[color]--;
        dist += (nextPos - pos + 6) % 6;
        pos = nextPos;
        break;
      }
    }
  }
  console.log(dist);
}
solve(input);
