import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputName = readdirSync(inputDirectory).find((name) => name.endsWith(".in"));
const input = readFileSync(join(inputDirectory, inputName), "latin1");

const swapped = input.replace(/[a-zA-Z]/g, (letter) =>
  letter === letter.toLowerCase() ? letter.toUpperCase() : letter.toLowerCase(),
);

writeFileSync(join(outputDirectory, inputName.slice(0, -3) + ".out"), swapped, "latin1");