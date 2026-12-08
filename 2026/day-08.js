import { readFileSync } from 'node:fs';

var input = `Seed: abcde
Password start: 60
Password length: 8`;
var input = readFileSync('./day-08-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   const chars = input.split('\n')[0].split(': ')[1].split('');
//   const start = parseInt(input.split('\n')[1].split(': ')[1]);
//   const length = parseInt(input.split('\n')[2].split(': ')[1]);
//   let i = 0;
//   while (chars.length < start + length) {
//     for (let j = 2 * i; j >= i; j--) {
//       chars.push(chars[j]);
//     }
//     i++;
//   }
//   console.log(chars.slice(start - 1, start - 1 + length).join(''));
// }
// solve(input);

function charAt(chars, i) {
  while (i > chars.length) {
    const n = Math.ceil((Math.sqrt(1 + 8 * (i - chars.length)) - 1) / 2);
    const end = chars.length + (n * (n + 1)) / 2;
    i = n + (end - i);
  }
  return chars[i - 1];
}

function solve(input) {
  console.log(input);
  const chars = input.split('\n')[0].split(': ')[1].split('');
  const start = parseInt(input.split('\n')[1].split(': ')[1]) + 100000000000000;
  const length = parseInt(input.split('\n')[2].split(': ')[1]);

  const pwd = [];
  for (let i = start; i < start + length; i++) {
    pwd.push(charAt(chars, i));
  }
  console.log(pwd.join(''));
}
solve(input);
