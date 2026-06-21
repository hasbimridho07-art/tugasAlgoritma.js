const prompt = require("prompt-sync")();

let jamKerja = parseInt(prompt("Masukkan jumlah jam kerja selama satu minggu: "));

let upahNormal = 2000;
let upahLembur = 3000;
let totalUpah;

if (jamKerja <= 48) {
    totalUpah = jamKerja * upahNormal;
} else {
    let jamLembur = jamKerja - 48;
    totalUpah = (48 * upahNormal) + (jamLembur * upahLembur);
}

console.log("Jumlah jam kerja =", jamKerja, "jam");
console.log("Upah mingguan = Rp" + totalUpah);