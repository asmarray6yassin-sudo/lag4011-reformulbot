const fs=require("node:fs");
process.chdir(__dirname);
const lire=f=>fs.readFileSync(f,"utf8");
let html=lire("interface.html");
for(const [cle,texte] of Object.entries({PORTRAIT:'data:image/jpeg;base64,'+fs.readFileSync('salma.jpg').toString('base64'),MOTEUR:lire('moteur.js'),CORPUS:JSON.stringify(JSON.parse(lire('corpus.json'))).replace(/</g,'\\u003c'),INTERACTION:lire('interaction.js')})){
 html=html.replace('__'+cle+'__',()=>texte);
}
fs.writeFileSync("ReformulBot.html",html);
console.log("Fichier autonome prêt.");
