const prompt = require("prompt-sync")({ sigint: true });

let gol = prompt("Golongan (A/B/C/D): ");
let jam = Number(prompt("Jam kerja seminggu: "));

let upah = 0;

        if (gol === "A") upah = 4000;
            else if (gol === "B") upah = 5000;
            else if (gol === "C") upah = 6000;
            else if (gol === "D") upah = 7500;

let gaji;
        if (jam > 48) {
                let lembur = jam - 48;
                gaji = (48 * upah) + (lembur * 3000);
            } else {
                gaji = jam * upah;
            }

        if (upah === 0) {
                console.log("Golongan tidak valid");
            } else {
                console.log("Gaji Mingguan: Rp " + gaji);
            }
