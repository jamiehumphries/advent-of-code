import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

const order = "roygbv";
const orderMax = order[0] + order.slice(1).split("").reverse().join("");
const waypoints = input[0].split("");

waypoints.sort((a, b) => orderMax.indexOf(a) - orderMax.indexOf(b));

export function run() {
  let distance = 0;
  let current = 0;
  for (const waypoint of waypoints) {
    const next = order.indexOf(waypoint);
    let diff = next - current;
    diff = diff > 0 ? diff : order.length + diff;
    distance += diff;
    current = next;
  }
  return distance;
}
