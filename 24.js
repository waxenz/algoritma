const prompt = require("prompt-sync")({ sigint: true });

function ubahKarakter(karakter) {
        if (karakter >= '0' && karakter <= '9') {
            return parseInt(karakter);
            } else {
                return -99;
            }
        }

            console.log('Karakter "5" menjadi: ' + ubahKarakter('5'));
            console.log('Karakter "A" menjadi: ' + ubahKarakter('A'));
            console.log('Karakter "0" menjadi: ' + ubahKarakter('0'));
            console.log('Karakter "?" menjadi: ' + ubahKarakter('?'));
