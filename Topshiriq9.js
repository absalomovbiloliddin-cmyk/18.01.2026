// Topshiriq 9: Foydalanuvchi kiritgan fayl nomini tekshiring va uning hajmini, yaratilgan sanasini ko'rsating.

const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Fayl nomi: ", (filename) => {
  if (fs.existsSync(filename)) {
    const stats = fs.statSync(filename);
    console.log("Hajmi:", stats.size, "bayt");
    console.log("Yaratilgan sana:", stats.birthtime);
  } else {
    console.log("Fayl topilmadi");
  }
  rl.close();
});
