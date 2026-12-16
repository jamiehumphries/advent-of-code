import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  const counts = {};
  for (const id of input) {
    counts[id] = counts[id] === undefined ? 0 : counts[id] + 1;
  }
  const idsByCount = Object.entries(counts).sort((a, b) => a[1] - b[1]);
  const mostCommon = idsByCount.slice(0, 3).map((x) => parseInt(x[0]));
  return mostCommon.reduce((x, y) => x * y, 1);
}
