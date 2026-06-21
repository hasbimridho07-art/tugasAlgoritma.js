const prompt = require("prompt-sync")();

let bilangan = parseInt(prompt("Masukkan sebuah bilangan bulat: "));

if (bilangan > 0) {
    console.log(bilangan + " adalah bilangan positif");
}
else if (bilangan < 0) {
    console.log(bilangan + " adalah bilangan negatif");
}
else {
    console.log("Bilangan tersebut adalah nol");
}