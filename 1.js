const prompt = require(`prompt-sync`)({ sigint: true });

let waktu = Number(prompt("Masukkan waktu (dalam detik): "));
let hari = parseInt(waktu / 86400); 
let sisaha = (waktu % 86400);
let jam = parseInt(sisaha / 3600);
let sisajam = parseInt( sisaha % 3600);
let menit = parseInt(sisajam / 60) 
let detik =  sisajam % 60

console.log (`hari: ${hari}\njam: ${jam}\nmenit: ${menit}\ndetik: ${detik}`);