const prompt = require("prompt-sync")({ sigint: true });

let x = 100;
let y = 2;
let z = 3;

console.log("Nilai Awal:");
console.log(`x: ${x}, y: ${y}, z: ${z}`);

let temp = x;
x = y;
y = z;
z = temp;
console.log("\nNilai Akhir:");
console.log(`x: ${x}, y: ${y}, z: ${z}`);