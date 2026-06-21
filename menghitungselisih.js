const prompt = require('prompt-sync')();
let tanggal1 = prompt("Masukkan tanggal pertama (dd:mm:yy)");
let tanggal2 = prompt("Masukkan tanggal kedua (dd:mm:yy)");

let [d1, m1, y1] = tanggal1.split(":").map(Number);
let [d2, m2, y2] = tanggal2.split(":").map(Number);

let totalHari1 = y1 * 365 + m1 * 30 + d1;
let totalHari2 = y2 * 365 + m2 * 30 + d2;

let selisih = Math.abs(totalHari2 - totalHari1);

let tahun = Math.floor(selisih / 365);
selisih %= 365;

let bulan = Math.floor(selisih / 30);
let hari = selisih % 30;

console.log("Tahun =", tahun);
console.log("Bulan =", bulan);
console.log("Hari =", hari);