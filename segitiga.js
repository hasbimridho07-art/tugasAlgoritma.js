const prompt = require('prompt-sync')();

let a = parseFloat(prompt("nilai a"));
let b = parseFloat(prompt("nilai b"));
let c = parseFloat(prompt("nilai c"));

let a2 = a * a;
let b2 = b * b;
let c2 = c * c;

if (a2 + b2 === c2) {
    console.log("Segitiga Siku-Siku");
} else if (a2 + b2 > c2) {
    console.log("Segitiga Lancip");
} else {
    console.log("Segitiga Tumpul");
}