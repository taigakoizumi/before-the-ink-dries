import { copyFileSync, readFileSync } from "node:fs";

copyFileSync("src/main.js", "main.js");

const src = readFileSync("src/main.js");
const out = readFileSync("main.js");
if (!src.equals(out)) {
  throw new Error("Built main.js does not match src/main.js");
}
