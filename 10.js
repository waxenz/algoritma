const prompt = require("prompt-sync")({ sigint: true });

let p = Number(prompt('Masukan Hari: '))
        if (p < 48 ){
                let c = p * 200000
                console.log(c)
            }else if (p => 48) {
                let t = p * 300000
                console.log(t)
            }
