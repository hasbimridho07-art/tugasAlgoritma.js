const prompt = require('prompt-sync')();

let a = parseInt(prompt("nilai a"));
let b = parseInt(prompt("nilai b"));
let c = parseInt(prompt("nilai c"));

let angka = [a, b, c];
angka.sort((x, y) => x - y);

console.log("Urutan bilangan:");
console.log(angka[0], angka[1], angka[2]);