import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

// [2] [*6] [0->9] [/2] [5] [1->9] [oct] [bksp] [*7]

export function run() {
  const buttons = [b1, b2, b3, b4, b5, b6, b7, b8, b9];
  const times = new Set([0]);
  let newTimes = [0];
  while (newTimes.length > 0) {
    const nextTimes = newTimes.flatMap((time) =>
      buttons.map((b) => {
        const nextTime = b(time);
        return nextTime < 10000 ? nextTime : time;
      }),
    );
    newTimes = [];
    for (const nextTime of nextTimes) {
      if (!times.has(nextTime)) {
        times.add(nextTime);
        newTimes.push(nextTime);
      }
    }
  }
  return [...times].reduce((a, b) => a + b, 0);
}

export function runA() {
  const times = new Set();
  const buttons = [b0, b1, b2, b3, b4, b5, b6, b7, b8, b9];
  for (const p1 of buttons) {
    for (const p2 of buttons) {
      for (const p3 of buttons) {
        const res = p3(p2(p1(0)));
        times.add(p3(p2(p1(0))));
      }
    }
  }
  return [...times].reduce((a, b) => a + b, 0);
}

function b0(n) {
  return n;
}

// [2]
function b1(n) {
  return n === 0 ? 2 : parseInt(n + "2");
}

// [*6]
function b2(n) {
  return n * 6;
}

// [0->9]
function b3(n) {
  return parseInt(n.toString().replaceAll("0", "9"));
}

// [/2]
function b4(n) {
  return Math.floor(n / 2);
}

// [5]
function b5(n) {
  return n === 0 ? 5 : parseInt(n + "5");
}

// [1->9]
function b6(n) {
  return parseInt(n.toString().replaceAll("1", "9"));
}

// [oct]
function b7(n) {
  return parseInt(n.toString(8));
}

// [bksp]
function b8(n) {
  return n < 10 ? n : parseInt(n.toString().slice(0, -1));
}

// [*7]
function b9(n) {
  return n * 7;
}
