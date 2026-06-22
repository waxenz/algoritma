const prompt = require("prompt-sync")({ sigint: true });

let n = Number(prompt("Masukkan nomor bulan (1–12): "));
let bulan = "";

        if (n === 1) bulan = "Januari";
            else if (n === 2) bulan = "Februari";
            else if (n === 3) bulan = "Maret";
            else if (n === 4) bulan = "April";
            else if (n === 5) bulan = "Mei";
            else if (n === 6) bulan = "Juni";
            else if (n === 7) bulan = "Juli";
            else if (n === 8) bulan = "Agustus";
            else if (n === 9) bulan = "September";
            else if (n === 10) bulan = "Oktober";
            else if (n === 11) bulan = "November";
            else if (n === 12) bulan = "Desember";
            else bulan = "Nomor bulan salah";

            console.log(bulan)
