import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

const width = input[0].length;
const height = input.length;
const size = Math.max(width, height);

export function run() {
  let count = 0;
  for (let x = 0; x < width - 1; x++) {
    for (let y = 0; y < height - 1; y++) {
      if (!isTree(x, y)) {
        continue;
      }
      for (let dx = 1; dx < size; dx++) {
        for (let dy = 0; dy < dx; dy++) {
          if (
            isTree(x - dy, y + dx - dy) &&
            isTree(x + dx - dy, y + dy) &&
            isTree(x + dx - 2 * dy, y + dx)
          ) {
            count++;
          }
        }
      }
    }
  }
  return count;
}

function isTree(x, y) {
  if (x < 0 || y < 0 || x >= width || y >= height) {
    return false;
  }
  return input[y][x] === "#";
}
