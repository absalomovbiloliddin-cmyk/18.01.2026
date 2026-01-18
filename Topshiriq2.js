// Topshiriq 2: Foydalanuvchidan ism va yoshini oling, keyin bu ma'lumotlarni user_info.txt fayliga yozing.


const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Ismingiz: ", (name) => {
  rl.question("Yoshingiz: ", (age) => {
    fs.writeFileSync("user_info.txt", `Ism: ${name}\nYosh: ${age}`);
    console.log("Ma'lumot saqlandi");
    rl.close();
  });
});
