const prompt = require("prompt-sync")({ sigint: true });

let te = Number(prompt(`masukan angka: `))

        if (te % 4 === 0 && te % 100 === 0) {
                console.log("Iya itu tahun kabisat");
            } else {
                console.log("No");
            }
