const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan nomor bulan (1-12): ", function(bulan) {
    rl.question("Masukkan tahun: ", function(tahun) {

        bulan = parseInt(bulan);
        tahun = parseInt(tahun);

        let hari;

        if ([1, 3, 5, 7, 8, 10, 12].includes(bulan)) {
            hari = 31;
        } 
        else if ([4, 6, 9, 11].includes(bulan)) {
            hari = 30;
        } 
        else if (bulan === 2) {
            if ((tahun % 400 === 0) || (tahun % 4 === 0 && tahun % 100 !== 0)) {
                hari = 29;
            } else {
                hari = 28;
            }
        } 
        else {
            console.log("Nomor bulan tidak valid!");
            rl.close();
            return;
        }

        console.log(`Jumlah hari pada bulan ${bulan} tahun ${tahun} adalah ${hari} hari.`);
        rl.close();
    });
});