import { readFileSync } from 'node:fs';

var input = `...#..
......
F...F.
L..7..
......
...#..`;
var input = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;
var input = readFileSync('./day-09-input.txt', 'utf8').trimEnd();
//
// function solve(input) {
//   console.log(input);
//   const board = input.split('\n').map((line) => line.split(''));
//
//   let hasChanged;
//   do {
//     hasChanged = false;
//     for (let i = 0; i < board.length; i++) {
//       for (let j = 0; j < board[i].length; j++) {
//         const cell = board[i][j];
//         if (cell === '.') {
//           const top = board[i - 1]?.[j];
//           const right = board[i][j + 1];
//           const bottom = board[i + 1]?.[j];
//           const left = board[i][j - 1];
//
//           const hasTop = '.|F7'.includes(top);
//           const hasRight = '.-7J'.includes(right);
//           const hasBottom = '.|LJ'.includes(bottom);
//           const hasLeft = '.-FL'.includes(left);
//
//           const forceTop = '|F7'.includes(top);
//           const forceRight = '-7J'.includes(right);
//           const forceBottom = '|LJ'.includes(bottom);
//           const forceLeft = '-FL'.includes(left);
//
//           if (
//             (!hasTop && hasRight && hasBottom && !hasLeft) ||
//             (forceRight && forceBottom)
//           ) {
//             hasChanged = true;
//             board[i][j] = 'F';
//           } else if (
//             (!hasTop && !hasRight && hasBottom && hasLeft) ||
//             (forceBottom && forceLeft)
//           ) {
//             hasChanged = true;
//             board[i][j] = '7';
//           } else if (
//             (hasTop && hasRight && !hasBottom && !hasLeft) ||
//             (forceTop && forceRight)
//           ) {
//             hasChanged = true;
//             board[i][j] = 'L';
//           } else if (
//             (hasTop && !hasRight && !hasBottom && hasLeft) ||
//             (forceTop && forceLeft)
//           ) {
//             hasChanged = true;
//             board[i][j] = 'J';
//           } else if (
//             (hasTop && !hasRight && hasBottom && !hasLeft) ||
//             (forceTop && forceBottom)
//           ) {
//             hasChanged = true;
//             board[i][j] = '|';
//           } else if (
//             (!hasTop && hasRight && !hasBottom && hasLeft) ||
//             (forceRight && forceLeft)
//           ) {
//             hasChanged = true;
//             board[i][j] = '-';
//           }
//         }
//       }
//     }
//   } while (hasChanged);
//   console.log(board.map((line) => line.join('')).join('\n'));
//
//   let score = 0;
//   for (let i = 0; i < board.length; i++) {
//     for (let j = 0; j < board[i].length; j++) {
//       const cell = board[i][j];
//       score +=
//         ({
//           '|': 2,
//           '-': 3,
//           F: 5,
//           7: 7,
//           L: 11,
//           J: 13,
//         }[cell] ?? 0) *
//         (1 + i + j * 1000);
//     }
//   }
//   console.log(score);
// }
// solve(input);

function solve(input) {
  console.log(input);
  const board = input.split('\n').map((line) => line.split(''));
  const pipeCount = board.flat().filter((cell) => cell !== '#').length;

  // Include a separator between rows so horizontal steps can't wrap.
  const stride = board[0].length + 1;
  const pipes = {
    '|': [-stride, stride],
    '-': [-1, 1],
    F: [1, stride],
    7: [-1, stride],
    L: [-stride, 1],
    J: [-stride, -1],
  };

  function pipeAt(pos) {
    return pipes[board[Math.floor(pos / stride)]?.[pos % stride]];
  }

  // Follow a forced pipe and rule out closing its loop too early.
  function blockedDirection(start) {
    const dir = [-stride, 1, stride, -1].find((d) =>
      pipeAt(start + d)?.includes(-d)
    );
    if (!dir) return;
    let prev = start;
    let end = start + dir;
    let size = 2;
    while (pipeAt(end)) {
      const next = end + pipeAt(end).find((d) => end + d !== prev);
      prev = end;
      end = next;
      size++;
    }
    if (size < pipeCount) return end - start;
  }

  let hasChanged;
  do {
    hasChanged = false;
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board[i].length; j++) {
        const cell = board[i][j];
        if (cell === '.') {
          const top = board[i - 1]?.[j];
          const right = board[i][j + 1];
          const bottom = board[i + 1]?.[j];
          const left = board[i][j - 1];

          const blocked = blockedDirection(i * stride + j);
          const hasTop = blocked !== -stride && '.|F7'.includes(top);
          const hasRight = blocked !== 1 && '.-7J'.includes(right);
          const hasBottom = blocked !== stride && '.|LJ'.includes(bottom);
          const hasLeft = blocked !== -1 && '.-FL'.includes(left);

          const forceTop = '|F7'.includes(top);
          const forceRight = '-7J'.includes(right);
          const forceBottom = '|LJ'.includes(bottom);
          const forceLeft = '-FL'.includes(left);

          if (
            (!hasTop && hasRight && hasBottom && !hasLeft) ||
            (forceRight && forceBottom)
          ) {
            hasChanged = true;
            board[i][j] = 'F';
          } else if (
            (!hasTop && !hasRight && hasBottom && hasLeft) ||
            (forceBottom && forceLeft)
          ) {
            hasChanged = true;
            board[i][j] = '7';
          } else if (
            (hasTop && hasRight && !hasBottom && !hasLeft) ||
            (forceTop && forceRight)
          ) {
            hasChanged = true;
            board[i][j] = 'L';
          } else if (
            (hasTop && !hasRight && !hasBottom && hasLeft) ||
            (forceTop && forceLeft)
          ) {
            hasChanged = true;
            board[i][j] = 'J';
          } else if (
            (hasTop && !hasRight && hasBottom && !hasLeft) ||
            (forceTop && forceBottom)
          ) {
            hasChanged = true;
            board[i][j] = '|';
          } else if (
            (!hasTop && hasRight && !hasBottom && hasLeft) ||
            (forceRight && forceLeft)
          ) {
            hasChanged = true;
            board[i][j] = '-';
          }
        }
      }
    }
  } while (hasChanged);
  console.log(board.map((line) => line.join('')).join('\n'));

  function getMoves(board, i, j) {
    const top = board[i - 1]?.[j];
    const right = board[i][j + 1];
    const bottom = board[i + 1]?.[j];
    const left = board[i][j - 1];

    if ('|F7'.includes(top)) {
      return [[i, j, null, 'bottom']];
    }
    if ('-7J'.includes(right)) {
      return [[i, j, null, 'left']];
    }
    if ('|LJ'.includes(bottom)) {
      return [[i, j, null, 'top']];
    }
    if ('-FL'.includes(left)) {
      return [[i, j, null, 'right']];
    }
  }

  let queue = [];
  outer: for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      const cell = board[i][j];
      const moves = getMoves(board, i, j);
      if (cell === '.' && moves) {
        queue = moves.map((m) => [[m], new Set()]);
        break outer;
      }
    }
  }
  console.log('queue', queue);

  let finalPath;
  while (queue.length > 0) {
    const [path, seen] = queue.pop();
    const [i, j, tile, dir] = path.at(-1);
    if (seen.has(`${i},${j}`)) {
      const [startI, startJ, , startDir] = path[0];
      if (
        seen.size === pipeCount &&
        i === startI &&
        j === startJ &&
        dir === startDir
      ) {
        finalPath = path;
        break;
      }
      continue;
    }
    const cell = board[i]?.[j];
    if (!cell || cell === '#') continue;
    if (path.length > 1) {
      const [r, c] = path.at(-2);
      if (board[r][c] === '.') {
        if ('|F7'.includes(board[r - 1]?.[c]) && !'|LJ'.includes(tile))
          continue;
        if ('-7J'.includes(board[r][c + 1]) && !'-FL'.includes(tile)) continue;
        if ('|LJ'.includes(board[r + 1]?.[c]) && !'|F7'.includes(tile))
          continue;
        if ('-FL'.includes(board[r][c - 1]) && !'-7J'.includes(tile)) continue;
      }
    }
    if (cell === '.') {
      if (dir === 'top') {
        queue.push(
          [
            path.concat([[i - 1, j, '|', 'top']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i, j + 1, 'F', 'right']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i, j - 1, '7', 'left']]),
            new Set([...seen, `${i},${j}`]),
          ]
        );
      } else if (dir === 'right') {
        queue.push(
          [
            path.concat([[i, j + 1, '-', 'right']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i - 1, j, 'J', 'top']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i + 1, j, '7', 'bottom']]),
            new Set([...seen, `${i},${j}`]),
          ]
        );
      } else if (dir === 'bottom') {
        queue.push(
          [
            path.concat([[i + 1, j, '|', 'bottom']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i, j + 1, 'L', 'right']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i, j - 1, 'J', 'left']]),
            new Set([...seen, `${i},${j}`]),
          ]
        );
      } else if (dir === 'left') {
        queue.push(
          [
            path.concat([[i, j - 1, '-', 'left']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i + 1, j, 'F', 'bottom']]),
            new Set([...seen, `${i},${j}`]),
          ],
          [
            path.concat([[i - 1, j, 'L', 'top']]),
            new Set([...seen, `${i},${j}`]),
          ]
        );
      }
    } else if (cell === '|') {
      if (dir === 'top') {
        queue.push([
          path.concat([[i - 1, j, '|', 'top']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'bottom') {
        queue.push([
          path.concat([[i + 1, j, '|', 'bottom']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    } else if (cell === '-') {
      if (dir === 'left') {
        queue.push([
          path.concat([[i, j - 1, '-', 'left']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'right') {
        queue.push([
          path.concat([[i, j + 1, '-', 'right']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    } else if (cell === 'F') {
      if (dir === 'top') {
        queue.push([
          path.concat([[i, j + 1, 'F', 'right']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'left') {
        queue.push([
          path.concat([[i + 1, j, 'F', 'bottom']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    } else if (cell === '7') {
      if (dir === 'top') {
        queue.push([
          path.concat([[i, j - 1, '7', 'left']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'right') {
        queue.push([
          path.concat([[i + 1, j, '7', 'bottom']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    } else if (cell === 'L') {
      if (dir === 'bottom') {
        queue.push([
          path.concat([[i, j + 1, 'L', 'right']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'left') {
        queue.push([
          path.concat([[i - 1, j, 'L', 'top']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    } else if (cell === 'J') {
      if (dir === 'bottom') {
        queue.push([
          path.concat([[i, j - 1, 'J', 'left']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      } else if (dir === 'right') {
        queue.push([
          path.concat([[i - 1, j, 'J', 'top']]),
          new Set([...seen, `${i},${j}`]),
        ]);
      }
    }
  }

  console.log(finalPath);
  if (finalPath) {
    for (let k = 1; k < finalPath.length; k++) {
      const [i, j] = finalPath[k - 1];
      board[i][j] = finalPath[k][2];
    }
  }

  let score = 0;
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      const cell = board[i][j];
      score +=
        ({
          '|': 2,
          '-': 3,
          F: 5,
          7: 7,
          L: 11,
          J: 13,
        }[cell] ?? 0) *
        (1 + i + j * 1000);
    }
  }
  console.log(score);
}
solve(input);
