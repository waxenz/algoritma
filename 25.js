const prompt = require("prompt-sync")({ sigint: true });

let totalBelanja = prompt("Masukkan total belanja: Rp ");
        let uangDibayar = prompt("Masukkan uang yang dibayar: Rp ");

        totalBelanja = parseInt(totalBelanja);
        uangDibayar = parseInt(uangDibayar);

        let kembalian = uangDibayar - totalBelanja;

        console.log("Total Belanja: Rp " + totalBelanja);
        console.log("Uang Dibayar: Rp " + uangDibayar);
        console.log("Total Kembalian: Rp " + kembalian);

        let daftarUang = [50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50];

        for (let i = 0; i < daftarUang.length; i++) {
        let nilai = daftarUang[i];

        if (kembalian >= nilai) {
            let jumlah = Math.floor(kembalian / nilai);
            console.log(jumlah + " x Rp " + nilai);
            kembalian = kembalian % nilai;
            }
        }
