const prompt = require("prompt-sync")({ sigint: true });

let clippingPixel = (nilai) => {
                if (nilai < 0) {
                return 0;
            }
            if (nilai > 255) {
                return 255;
            }
            return nilai;
        };
            console.log(clippingPixel(-50));
            console.log(clippingPixel(128));
            console.log(clippingPixel(500));
