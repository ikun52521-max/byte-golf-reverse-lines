import { readdirSync, readFileSync, writeFileSync } from "fs";

const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");

if (text.endsWith("\n")) {
  lines.pop();
}

const answer = text === ""
  ? ""
  : lines.map((line) => [...line].reverse().join("")).join("\n") + "\n";

writeFileSync("/output/" + name.replace(/\.in$/, ".out"), answer);
