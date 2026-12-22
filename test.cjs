const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const lire=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'));
const c=lire("corpus.json"), t=lire("essais.json");
assert.equal(c.length,96);
assert.equal(new Set(c.map(x=>x.attitude)).size,6);
assert.equal(new Set(c.concat(t).map(x=>x.phrase.toLowerCase())).size,c.length+t.length);
for(const k of new Set(c.map(x=>x.attitude)))assert.equal(c.filter(x=>x.attitude===k).length,16);
const classer=require('./moteur.js')(c);
let ok=0;
for (const x of t){
  const r=classer(x.phrase), bon=r.attitude===x.attitude;
  ok+=Number(bon);
  console.log(bon?"OK":"ÉCART",x.phrase,"=>",r.attitude,"(référence : "+x.attitude+")");
}
console.log(ok+"/"+t.length+" accords avec les annotations proposées.");
assert.equal(classer("...").attitude,"Indéterminée");
