const prompt = require(`prompt-sync`)({ sigint: true });
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
    });

function hitungSelisihTanggalDenganSpasi(tanggalStr1, tanggalStr2) {
const keTotalHari = (str) => {
const [hari, bulan, tahun] = str.split(' ').map(Number);
return (tahun * 365) + (bulan * 30) + hari;
    };

const selisihHari = Math.abs(keTotalHari(tanggalStr2) - keTotalHari(tanggalStr1));
const tahunSelisih = Math.floor(selisihHari / 365);
const sisaHari = selisihHari % 365;
const bulanSelisih = Math.floor(sisaHari / 30);
const hariSelisih = sisaHari % 30;

return { tahun: tahunSelisih, bulan: bulanSelisih, hari: hariSelisih };
    }

rl.question("Masukkan tanggal pertama (format dd mm yyyy)\nContoh: 12 11 2025: ", (tgl1) => {
rl.question("Masukkan tanggal kedua (format dd mm yyyy)\nContoh: 03 06 2015: ", (tgl2) => {

if (tgl1 && tgl2) {
const hasil = hitungSelisihTanggalDenganSpasi(tgl1, tgl2);
const hasilString = `(${hasil.tahun} tahun, ${hasil.bulan} bulan, ${hasil.hari} hari)`;

console.log("\nPerhitungan Selisih Tanggal");
console.log(`Tanggal Awal: ${tgl1}`);
console.log(`Tanggal Akhir: ${tgl2}`);
console.log("----------------------------------------");
console.log(`Hasil: ${hasilString}`);
console.log(`\nHasil selisihnya adalah:\n${hasilString}`);
} 
else {
    console.log("Input tidak lengkap. Program dibatalkan.");
    }
rl.close();
});
});