const prompt = require('prompt-sync')();
let bulan = parseInt(prompt("Masukkan nomor bulan (1-12):"));

const namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
];

if (bulan >= 1 && bulan <= 12) {
    console.log(namaBulan[bulan - 1]);
} else {
    console.log("Nomor bulan tidak valid");
}