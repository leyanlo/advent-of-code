import { readFileSync } from 'node:fs';

var input = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`;
var input = readFileSync('./day-11-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   let acc = 2026;
//   for (const line of input.split('\n')) {
//     const [instr, cond = "true"] = line.split(' if ');
//     if (eval(cond)) {
//       eval(instr)
//     }
//   }
//   console.log(acc)
// }
// solve(input);

/*
acc = acc + -359 // acc is 2026+359=2,385
acc = 4769 - acc if acc < 2385 // acc is 2,385 or 4769-2,385=2,384
acc = acc + -1 if acc < 2384 // acc is [2,384,2,385]
acc = 4765 - acc if acc < 2382 // acc is [2,384,2,385] or 4765-[2,384,2,385]=[2,381,2,380]
acc = acc + 1 if acc > 2380 // acc is [2380,2383,2384]
acc = 4773 - acc if acc > 2385 //
acc = 3937 - acc
acc = acc + -8 if acc > 1554
acc = acc + 513
acc = 2109 - acc if acc > 1055
acc = 1538 - acc
acc = acc + 48 if acc < 460
*/

function solve(input) {
  let accs = [[2026, 2026]];
  for (const line of input.split('\n').reverse()) {
    const [instr, cond = 'true'] = line.split(' if ');
    const [, , arg1, op, arg2] = instr.split(' ');
    const [, cmp, value] = cond.split(' ');
    const limit = +value;
    let nextAccs = [];
    for (let [left, right] of accs) {
      if (cmp === '<' && right >= limit) {
        nextAccs.push([Math.max(left, limit), right]);
      } else if (cmp === '>' && left <= limit) {
        nextAccs.push([left, Math.min(right, limit)]);
      }

      [left, right] =
        op === '+' ? [left - arg2, right - arg2] : [arg1 - right, arg1 - left];

      if (cmp === '<') {
        right = Math.min(right, limit - 1);
      } else if (cmp === '>') {
        left = Math.max(left, limit + 1);
      }

      if (left <= right) {
        nextAccs.push([left, right]);
      }
    }
    accs = nextAccs;

    nextAccs = [];
    for (const [left, right] of accs.sort(([a], [b]) => a - b)) {
      const last = nextAccs.at(-1);
      if (last && left <= last[1] + 1) {
        last[1] = Math.max(last[1], right);
      } else {
        nextAccs.push([left, right]);
      }
    }
    accs = nextAccs;
  }
  console.log(accs.reduce((acc, [left, right]) => acc + right - left + 1, 0));
}
solve(input);

/*
acc = 4530 - acc // acc is 4530-2026=2,504
acc = acc + 908 // acc is 2,504-908=1,596
acc = 2431 - acc // acc is 2431-1,596=835
acc = 1669 - acc if acc < 835 // acc is 835 or 1669-835=834
acc = acc + -209 // acc is [834,835]+209=[1,043,1,044]
acc = 2124 - acc
acc = acc + 566
acc = acc + -2 if acc > 515
acc = 1027 - acc if acc < 514
acc = 686 - acc
...
*/
