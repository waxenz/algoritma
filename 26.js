const prompt = require("prompt-sync")({ sigint: true });

let angka = Number(prompt("Masukkan angka 1-10: "));
            let hasil = "";

            if (angka == 1) {
                hasil = "I";
                console.log(hasil);
            } else if (angka == 2) {
                hasil = "II";
                console.log(hasil);
            } else if (angka == 3) {
                hasil = "III";
                console.log(hasil);
            } else if (angka == 4) {
                hasil = "IV";
                console.log(hasil);
            } else if (angka == 5) {
                hasil = "V";
                console.log(hasil);
            } else if (angka == 6) {
                hasil = "VI";
                console.log(hasil);
            } else if (angka == 7) {
                hasil = "VII";
                console.log(hasil);
            } else if (angka == 8) {
                hasil = "VIII";
                console.log(hasil);
            } else if (angka == 9) {
                hasil = "IX";
                console.log(hasil);
            } else if (angka == 10) {
                hasil = "X";
                console.log(hasil);
            } else {
                hasil = "Angka di luar jangkauan 1-10";
                console.log(hasil);
            }
