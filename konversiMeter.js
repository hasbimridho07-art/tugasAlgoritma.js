const prompt = require('prompt-sync')();
let meter = parseFloat(prompt("Masukkan panjang benda (meter):"));

let inci = meter / 0.0254;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log("Inci =", inci);
console.log("Kaki =", kaki);
console.log("Yard =", yard);