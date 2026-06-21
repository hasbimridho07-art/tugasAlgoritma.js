const prompt = require("prompt-sync")();
let tinggi = parseFloat(prompt("Masukkan tinggi badan (cm):"));

let beratIdeal = (tinggi - 100) - 0.1 * (tinggi - 100);

console.log("Berat badan ideal =", beratIdeal.toFixed(2), "kg");