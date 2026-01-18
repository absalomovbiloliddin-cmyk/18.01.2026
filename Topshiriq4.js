// Topshiriq 4: Foydalanuvchidan fayl nomini so'rang va ushbu faylni o'chiradigan dastur yarating. Fayl topilmasa, xatolik xabarini ko'rsating.

const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("O'chiriladigan fayl nomi: ", (filename) => {
  if (fs.existsSync(filename)) {
    fs.unlinkSync(filename);
    console.log("Fayl o'chirildi");
  } else {
    console.log("Fayl topilmadi");
  }
  rl.close();
});
