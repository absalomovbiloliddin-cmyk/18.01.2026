// Topshiriq 3: diary.txt fayliga har kuni yangi yozuv qo'shadigan dastur yozing. Har bir yozuvda sana va matn bo'lsin.

const fs = require("fs");

const date = new Date().toLocaleString();
const text = "Bugun Node.js o'rgandim";

fs.appendFileSync("diary.txt", `${date} - ${text}\n`);
console.log("Yozuv qo'shildi");
