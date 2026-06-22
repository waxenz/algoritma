const prompt = require("prompt-sync")({ sigint: true });

let uang = Number(prompt(`Jumlah uang: `))
let va1 = parseInt(uang / 1000)
let si = uang % 1000
let va2 = parseInt(si / 500)
let si2 = si % 500
let va3 = parseInt(si2 / 100)
let si3 = si2 % 100
let va4 = parseInt(si3 / 50)
let si4 = si3 % 50
let va5 = parseInt(si4 / 25)
        
console.log(`${va1} pecahan 1000: \n${va2} pecahan 500: \n${va3} pecahan 100 \n${va4} pecahan 50\n${va5} pecahan 25`)
