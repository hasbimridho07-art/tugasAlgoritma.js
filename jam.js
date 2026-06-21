const prompt = require('prompt-sync')();

function tambahSatuDetik(jam) {
    let [hh, mm, ss] = jam.split(":").map(Number);

    ss++;

    if (ss === 60) {
        ss = 0;
        mm++;
    }

    if (mm === 60) {
        mm = 0;
        hh++;
    }

    if (hh === 24) {
        hh = 0;
    }

    return (
        String(hh).padStart(2, "0") + ":" +
        String(mm).padStart(2, "0") + ":" +
        String(ss).padStart(2, "0")
    );
}

console.log(tambahSatuDetik("14:27:31")); // 14:27:32
console.log(tambahSatuDetik("15:36:59")); // 15:37:00
console.log(tambahSatuDetik("10:59:59")); // 11:00:00
console.log(tambahSatuDetik("23:59:59")); // 00:00:00