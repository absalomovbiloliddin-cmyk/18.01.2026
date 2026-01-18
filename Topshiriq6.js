// Topshiriq 6: projects nomli papka yarating, ichida frontend, backend, va database papkalarini yarating.

const fs = require("fs");

fs.mkdirSync("projects/frontend", { recursive: true });
fs.mkdirSync("projects/backend", { recursive: true });
fs.mkdirSync("projects/database", { recursive: true });

console.log("Papkalar yaratildi");
