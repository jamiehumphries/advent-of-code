import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  let password = 0;
  let dial = 50;

  for (const line of input) {
    const dir = line[0] === "R" ? +1 : -1;
    const dist = +line.substring(1);

    for (let n = 0; n < dist; n++) {
      dial += dir;
      password += +(dial % 100 === 0);
    }
  }

  console.log(password);
}
