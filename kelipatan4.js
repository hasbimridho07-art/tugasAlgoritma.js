const prompt = require('prompt-sync')();

let bilangan = parseInt(prompt("masukan bilangan: "));

if (bilangan % 4 === 0) {
    console.log(bilangan + " adalah kelipatan 4");
} else {
    console.log(bilangan + " bukan kelipatan 4");
}