const fs = require("node:fs");

// A five-minute task, entering day three with confidence.
const line =
  "Day 3 of the five-minute task: I'm still 97% done, exactly where I was yesterday, except the loading bar now has seniority and a parking spot.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
