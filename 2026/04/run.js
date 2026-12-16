import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  let total = 0;
  // const barcodes = input;
  const barcodes = [input.join("")];
  for (const barcode of barcodes) {
    const letters = barcode.split("");
    for (let length = 1; length <= barcode.length; length++) {
      if (hasInstruction(letters, length)) {
        total += length;
        break;
      }
    }
  }
  return total;
}

function hasInstruction(letters, length) {
  const groups = Object.values(Object.groupBy(letters, (_, i) => i % length));
  return groups.every((group) => {
    const set = new Set(group);
    set.delete("?");
    return set.size <= 1;
  });
}
