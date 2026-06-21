const prompt = require('prompt-sync')();

let totalBelanja = parseInt(prompt("masukan total belanja: "))
let diskon = 0;

if (totalBelanja > 100000) {
    diskon = totalBelanja * 0.10;
}

let bayar = totalBelanja - diskon;

console.log("Total Belanja : Rp" + totalBelanja);
console.log("Diskon        : Rp" + diskon);
console.log("Total Bayar   : Rp" + bayar);