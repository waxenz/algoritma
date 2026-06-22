const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan sisi a: "));
let b = Number(prompt("Masukkan sisi b: "));
let c = Number(prompt("Masukkan sisi c (paling panjang): "));

    let a2 = a * a;
    let b2 = b * b;
    let c2 = c * c;
    let pesan = "";

        if (c <= a || c <= b) {
                pesan = "Input salah: c harus sisi paling panjang";
            } else if (c2 === a2 + b2) {
                pesan = "Segitiga siku-siku";
            } else if (c2 > a2 + b2) {
                pesan = "Segitiga tumpul";
            } else {
                pesan = "Segitiga lancip";
            }
            console.log(pesan);
