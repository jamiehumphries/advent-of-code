import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n")
  .map((line) => line.trim().split(""));

export function run() {
  let total = 0;
  let changed;
  do {
    changed = false;
    for (let i = 0; i < input.length; i++) {
      for (let j = 0; j < input[0].length; j++) {
        if (getPosition(i, j) !== "@") {
          continue;
        }
        const neighbours = getNeighbours(i, j);
        if (neighbours.filter((pos) => pos === "@").length < 4) {
          total++;
          changed = true;
          input[i][j] = ".";
        }
      }
    }
  } while (changed);
  console.log(total);
}

// prettier-ignore
function getNeighbours(i, j) {
  return [
    [-1, -1], [-1, 0], [-1, 1],
    [ 0, -1],          [ 0, 1],
    [ 1, -1], [ 1, 0], [ 1, 1],
  ].map(([di, dj]) => getPosition(i + di, j + dj));
}

function getPosition(i, j) {
  const row = input[i];
  if (!row) {
    return undefined;
  }
  return row[j];
}
