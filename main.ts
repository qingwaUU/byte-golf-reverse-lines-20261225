import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const inputBytes = readFileSync("/input/" + inputName);
const decoder = new TextDecoder("utf-8", { ignoreBOM: true });
const inputText = decoder.decode(inputBytes);

const lines = inputText === "" ? [] : inputText.split("\n");
if (inputText.endsWith("\n")) {
  lines.pop();
}

const reversedLines = lines.map((line) => [...line].reverse().join(""));
const outputText =
  reversedLines.length === 0 ? "" : reversedLines.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync("/output/" + outputName, outputText, "utf8");
