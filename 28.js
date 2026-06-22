const prompt = require("prompt-sync")({ sigint: true });

let tinggi = parseFloat(prompt("Masukkan tinggi badan (cm): "));
            let berat = parseFloat(prompt("Masukkan berat badan (kg): "));

            let beratIdeal = tinggi - 100;
            let selisih = Math.abs(berat - beratIdeal);

            if (selisih <= 2) {
                console.log("ideal");
            } else {
                console.log("tidak ideal");
            }
