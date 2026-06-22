const prompt = require("prompt-sync")({ sigint: true });

let bulan = Number(prompt("Masukkan nomor bulan (1-12): "));
let tahun = Number(prompt("Masukkan tahun: "));
let hari;

        if (bulan === 1) hari = 31;
            else if (bulan === 2) {

        if (tahun % 4 === 0) hari = 29;
            else hari = 28;
            }
            else if (bulan === 3) hari = 31;
            else if (bulan === 4) hari = 30;
            else if (bulan === 5) hari = 31;
            else if (bulan === 6) hari = 30;
            else if (bulan === 7) hari = 31;
            else if (bulan === 8) hari = 31;
            else if (bulan === 9) hari = 30;
            else if (bulan === 10) hari = 31;
            else if (bulan === 11) hari = 30;
            else if (bulan === 12) hari = 31;
            else hari = "Nomor bulan salah";

            console.log("Jumlah hari:", hari);
