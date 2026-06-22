const prompt = require("prompt-sync")({ sigint: true });

let angka = Number(prompt("Masukkan angka 1-4: "));
let teks = "";

        if (angka === 1) teks = "satu";
            else if (angka === 2) teks = "dua";
            else if (angka === 3) teks = "tiga";
            else if (angka === 4) teks = "empat";
            else teks = "Angka yang dimasukkan salah";

            console.log(teks)
