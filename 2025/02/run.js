import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  let sum = 0;
  const ranges = input[0]
    .split(",")
    .map((range) => range.split("-").map((n) => +n));
  for (const range of ranges) {
    const [min, max] = range;
    for (let n = min; n <= max; n++) {
      const s = n.toString();
      if (s.match(/^(\d+)\1+$/)) {
        sum += n;
      }
    }
  }

  console.log(sum);
}
