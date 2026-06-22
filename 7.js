const prompt = require("prompt-sync")({ sigint: true });

let inputMeter = readlineSync.question("Masukkan panjang dalam meter: ");
let meter = parseFloat(inputMeter);

if (isNaN(meter)) {
console.log("Error: Yang kamu masukkan bukan angka. Program dihentikan.");
    } else {
        let yard = meter / 0.9144;
        let kaki = meter / 0.3048;
        let inci = meter / 0.0254;

        console.log(`${meter} meter sama dengan:`);
        console.log(`${yard.toFixed(2)} yard`);
        console.log(`${kaki.toFixed(2)} kaki`);
        console.log(`${inci.toFixed(2)} inci`);
        }
