import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n\n");

const ranges = input[0]
  .trim()
  .split("\n")
  .map((range) => {
    const [min, max] = range.split("-").map((n) => +n);
    return { min, max };
  });
const ingredients = input[1]
  .trim()
  .split("\n")
  .map((n) => +n);

export function runA() {
  const fresh = ingredients.filter(isFresh);
  console.log(fresh.length);
}

export function run() {
  let sum = 0;
  for (let i = 0; i < ranges.length; i++) {
    const rangeA = ranges[i];
    if (rangeA.merged) {
      continue;
    }
    let changed;
    do {
      changed = false;
      for (let j = i + 1; j < ranges.length; j++) {
        const rangeB = ranges[j];
        if (rangeB.merged) {
          continue;
        }
        if (tryMerge(rangeA, rangeB)) {
          changed = true;
        }
      }
    } while (changed);
    sum += rangeA.max - rangeA.min + 1;
  }

  console.log(sum);
}

function isFresh(n) {
  for (const range of ranges) {
    const { min, max } = range;
    if (min <= n && n <= max) {
      return true;
    }
  }
  return false;
}

function tryMerge(rangeA, rangeB) {
  if (rangeA.min > rangeB.max || rangeA.max < rangeB.min) {
    return false;
  }

  rangeA.min = Math.min(rangeA.min, rangeB.min);
  rangeA.max = Math.max(rangeA.max, rangeB.max);

  rangeB.min = undefined;
  rangeB.max = undefined;
  rangeB.merged = true;

  return true;
}
