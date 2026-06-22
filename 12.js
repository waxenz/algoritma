const prompt = require("prompt-sync")({ sigint: true });

let input = prompt("Masukkan sebuah kata: ");
        if (input > 0){
                console.log("Positif");
            }else if (input < 0){
                console.log("Negatif");
            }else {
                console.log("Nol");
            }
