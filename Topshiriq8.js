// Topshiriq 8: Joriy papkadagi barcha .txt fayllarni topib, ularning nomlarini konsolga chiqaring.

const fs = require("fs");

const files = fs.readdirSync(".");

files
  .filter(file => file.endsWith(".txt"))
  .forEach(file => console.log(file));
