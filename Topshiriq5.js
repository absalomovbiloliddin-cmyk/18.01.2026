// Topshiriq 5: draft.txt nomli faylni final.txt ga o'zgartiradigan dastur yozing.

const fs = require("fs");

fs.renameSync("o'chirishKerakBo'lganFayl.txt", "final.txt");
console.log("Fayl nomi o'zgartirildi");
