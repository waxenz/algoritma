const prompt = require("prompt-sync")({ sigint: true });

let karakter = prompt("Masukkan karakter angka (0-9):");
    
        if (karakter.length !== 1) {
                console.log("Harap masukkan satu karakter!");
                return;
            }
    
        if (karakter >= '0' && karakter <= '9') {
                let angka = parseInt(karakter);
                console.log(`Karakter '${karakter}' diubah menjadi angka ${angka}`);
            } else {
                console.log("Karakter yang dimasukkan bukan angka!");
            }
