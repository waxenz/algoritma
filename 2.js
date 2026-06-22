const prompt = require(`prompt-sync`)({ sigint: true });

function adalahTahunKabisat(tahun) {
      
        if ((tahun % 4 === 0 && tahun % 100 !== 0) || tahun % 400 === 0) {
            return "Tahun Kabisat";
        } else {
            return "Bukan Tahun Kabisat";
        }
        }
        console.log(adalahTahunKabisat(2020));
        console.log(adalahTahunKabisat(2021)); 