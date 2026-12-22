const fs=require('node:fs');process.chdir(__dirname);
const read=name=>fs.readFileSync(name,'utf8');
const json=name=>JSON.stringify(JSON.parse(read(name+'.json'))).replace(/</g,'\\u003c');
const pictures=['salma','amine','sara'].map(name=>'data:image/jpeg;base64,'+fs.readFileSync(name+'.jpg').toString('base64'));
const tags={IMAGES:JSON.stringify(pictures),DATA:json('corpus'),TESTS:json('essais'),STYLE:read('dashboard.css')+'\n'+read('atelier.css'),CONTENT:read('scenarios.js'),MEDIA:read('media.js'),SCRIPT:read('dashboard.js'),ENGINE:read('moteur.js')};
const html=read('dashboard.html').replace(/@@([A-Z]+)@@/g,(_,n)=>tags[n]);
if(html.includes('@@'))throw Error('Balise non remplacée');
fs.writeFileSync('index.html',html);
console.log('ReformulBot 2.0 prêt',Buffer.byteLength(html),'octets');
