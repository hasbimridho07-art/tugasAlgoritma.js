const prompt = require('prompt-sync')();
let jumlahHari = parseFloat(prompt("Masukkan lama proyek (hari):"));

let tahun = Math.floor(jumlahHari / 365);
let sisaHari = jumlahHari % 365;

let bulan = Math.floor(sisaHari / 30);
let hari = sisaHari % 30;

console.log("Tahun =", tahun);
console.log("Bulan =", bulan);
console.log("Hari =", hari);