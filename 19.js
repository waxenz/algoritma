const prompt = require("prompt-sync")({ sigint: true });

let n = Number(prompt("Masukkan bilangan positif: "));
let hasil = "";

    if (n % 4 === 0) hasil = "Bilangan tersebut adalah kelipatan 4";
        else hasil = "Bukan kelipatan 4";

        console.log(hasil);
