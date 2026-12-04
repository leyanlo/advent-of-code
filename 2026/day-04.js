import { readFileSync } from 'node:fs';
//
// var input = `rgbrgbrgbr
// ?rv
// o??v???y
// ??bg?v??
// ??b?????
// ???`;
// var input = readFileSync('./day-04-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   let sum = 0;
//   for (const line of input.split('\n')) {
//     console.log(line);
//     outer: for (let len = 1; len <= line.length; len++) {
//       const instr = Array.from({ length: len }, () => '?');
//       for (let i = 0; i < line.length; i++) {
//         if (instr[i % len] === '?') {
//           instr[i % len] = line[i];
//         }
//         if (instr[i % len] !== line[i] && line[i] !== '?') {
//           continue outer;
//         }
//       }
//       console.log(len);
//       sum += len;
//       break;
//     }
//   }
//   console.log(sum);
// }
// solve(input);

var input = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;
var input = readFileSync('./day-04-input.txt', 'utf8').trimEnd();

function solve(input) {
  let sum = 0;
  const line = input.split('\n').join('');
  console.log(line);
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
  console.log(sum);
}
solve(input);
