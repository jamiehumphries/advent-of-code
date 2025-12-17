import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .split("\n");

export function runA() {
  const inputA = input.map((line) => line.trim().split(/\s+/g));
  const operators = inputA.pop();
  const numbers = inputA.map((line) => line.map((n) => +n));
  let sum = 0;
  for (let j = 0; j < inputA[0].length; j++) {
    const operator = operators[j];
    let answer = operator === "*" ? 1 : 0;
    for (let i = 0; i < inputA.length; i++) {
      const n = numbers[i][j];
      if (operator === "*") {
        answer *= n;
      } else {
        answer += n;
      }
    }
    sum += answer;
  }
  console.log(sum);
}

export function run() {
  const rewrite = [];
  const maxJ = Math.max(...input.map((line) => line.length));
  for (let j = 0; j < maxJ; j++) {
    rewrite[j] = [];
    for (let i = 0; i < input.length; i++) {
      rewrite[j][i] = input[i][j] || " ";
    }
  }

  console.log(rewrite);

  const sums = [];
  let sum;
  for (const line of rewrite) {
    const operator = line.pop();
    if (operator === "+" || operator === "*") {
      sum = { operator, numbers: [] };
    } else if (line.every((n) => n === " ")) {
      sums.push(sum);
      continue;
    }
    const number = +line.map((n) => n.trim()).join("");
    sum.numbers.push(number);
  }
  sums.push(sum);

  let total = 0;
  for (const { operator, numbers } of sums) {
    const answer = numbers.reduce(
      (ans, n) => {
        if (operator === "*") {
          ans *= n;
        } else {
          ans += n;
        }
        return ans;
      },
      operator === "*" ? 1 : 0,
    );

    console.log(operator, numbers, answer);
    total += answer;
  }

  console.log(total);
}
