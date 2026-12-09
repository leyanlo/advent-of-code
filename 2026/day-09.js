import { readFileSync } from 'node:fs';

const input = readFileSync('./day-09-input.txt', 'utf8').trimEnd();

function solve(input, part) {
  const board = input.split('\n').map((line) => line.split(''));
  const pipeCount = board.flat().filter((cell) => cell !== '#').length;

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
    return pipes[board[~~(pos / stride)]?.[pos % stride]];
  }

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

          const blocked = part === 2 && blockedDirection(i * stride + j);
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
solve(input, 1);
solve(input, 2);
