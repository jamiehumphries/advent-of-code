import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  let sum = 0;
  for (const bank of input) {
    const joltage = getMaxJoltage(bank, 12);
    sum += joltage;
  }
  console.log(sum);
}

function getMaxJoltage(bank, length) {
  const batteries = bank
    .trim()
    .split("")
    .map((n) => +n);

  let joltage = "";
  let startIndex = 0;
  for (let position = 1; position <= length; position++) {
    const search = batteries.slice(startIndex, position - length || undefined);
    const digit = Math.max(...search);
    joltage += digit.toString();
    startIndex += search.indexOf(digit) + 1;
  }
  return +joltage;
}
