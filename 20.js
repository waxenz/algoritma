const prompt = require("prompt-sync")({ sigint: true });

let total = Number(prompt("Masukkan total belanja: "));
let diskon = 0;

    if (total > 100000) {
            diskon = total * 0.1; 
        }

        let st = total - diskon;

            console.log("Diskon:", diskon);
            console.log("Total setelah diskon:", st);
