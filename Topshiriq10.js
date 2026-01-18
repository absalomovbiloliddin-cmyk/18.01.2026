// Topshiriq 10: config.json fayli mavjud emasligini tekshiring va mavjud bo'lmasa, standart sozlamalar bilan yangi fayl yarating.

const fs = require("fs");

if (!fs.existsSync("config.json")) {
  fs.writeFileSync(
    "config.json",
    JSON.stringify({ theme: "dark", lang: "uz" }, null, 2)
  );
  console.log("config.json yaratildi");
} else {
  console.log("config.json allaqachon mavjud");
}
