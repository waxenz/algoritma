const prompt = require("prompt-sync")({ sigint: true });

let tinggi = parseInt(prompt(`Masukan tinggi bandan: `))
let hi = tinggi - 100
let ha = hi * 0.9
console.log(ha)
