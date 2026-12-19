const fs = require("node:fs");

// A five-minute task, entering day three with confidence.
const line =
  "Day 3 of the five-minute task: I'm 97% done, which is exactly where I was yesterday, only now the loading bar has seniority.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
