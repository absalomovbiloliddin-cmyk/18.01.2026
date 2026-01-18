// Topshiriq 7: Bo'sh temp papkasini o'chiradigan dastur yozing.

const fs = require("fs");

if (fs.existsSync("temp")) {
  fs.rmdirSync("temp");
  console.log("Temp papkasi o'chirildi");
} else {
  console.log("Temp papkasi mavjud emas");
}
