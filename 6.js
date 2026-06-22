const prompt = require("prompt-sync")({ sigint: true });

let cm1 = Number(prompt(`Masukan Jarak(cm): `));
let km = parseInt(cm1 / 100000)
let sv1 = cm1 % 100000
let m = parseInt(sv1 / 1000)
let s2 = sv1 % 1000
let cm = parseInt(s2 / 100)

console.log(`jarak ${cm1} cm\n berati jarak yang harus ditempuh adalah: ${km} km, ${m} m, ${cm}`)
