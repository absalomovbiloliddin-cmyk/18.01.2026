// Topshiriq 11: backup papkasiga barcha .json fayllarning nusxasini yaratadigan dastur yozing.

const fs = require("fs");
const path = require("path");

if (!fs.existsSync("backup")) {
  fs.mkdirSync("backup");
}

fs.readdirSync(".")
  .filter(file => file.endsWith(".json"))
  .forEach(file => {
    fs.copyFileSync(file, path.join("backup", file));
  });

console.log("JSON fayllar backup qilindi");
