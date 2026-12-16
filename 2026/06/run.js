import { readFileSync } from "fs";
import { resolve } from "path";

const input = readFileSync(resolve(import.meta.dirname, "input.txt"))
  .toString()
  .trim()
  .split("\n");

export function run() {
  let nodes = {};
  for (const line of input) {
    let [start, others] = line.split("-");
    nodes[start] ||= new Set();
    others = others.split(",");
    for (const other of others) {
      nodes[other] ||= new Set();
      nodes[start].add(other);
      nodes[other].add(start);
    }
  }
  nodes = Object.entries(nodes);

  const size = Math.sqrt(nodes.length);

  const grid = Array(size).fill(Array(size).fill(null));

  const corners = nodeGroup(nodes, 2);
  const edges = nodeGroup(nodes, 3);
  const middles = nodeGroup(nodes, 4);
}

function nodeGroup(nodes, numberOfConnections) {
  return nodes.filter(([_, value]) => value.size === numberOfConnections);
}
