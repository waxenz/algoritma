const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Bilangan pertama: "));
let b = Number(prompt("Bilangan kedua: "));
let c = Number(prompt("Bilangan ketiga: "));
    let x, y, z;

        if (a <= b && a <= c) {
                x = a;
                if (b <= c) { y = b; z = c; }
                    else { y = c; z = b; }
            } 
            else if (b <= a && b <= c) {
                x = b;
                if (a <= c) { y = a; z = c; }
                    else { y = c; z = a; }
            }
            else {
                x = c;
                if (a <= b) { y = a; z = b; }
                    else { y = b; z = a; }
            }

            console.log(x, y, z);
