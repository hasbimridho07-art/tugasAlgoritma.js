const prompt = require('prompt-sync')();
let cm = parseInt(prompt("Masukkan jarak (cm):"));

let km = Math.floor(cm / 100000);
cm %= 100000;

let meter = Math.floor(cm / 100);
cm %= 100;

console.log("Kilometer :", km);
console.log("Meter :", meter);
console.log("Sentimeter :", cm);