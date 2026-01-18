// Topshiriq 1: students.txt nomli fayl yarating va ichiga 5 ta talaba ismini yozing. Keyin bu faylni o'qib, konsolga chiqaring.

const fs = require("fs");

const students = `Cristiano Ronaldo
Kevin De Bruyne
Joao Cancelo
Eder Militao
Raphinya`;

fs.writeFileSync("students.txt", students);

const data = fs.readFileSync("students.txt", "utf8");
console.log(data);
