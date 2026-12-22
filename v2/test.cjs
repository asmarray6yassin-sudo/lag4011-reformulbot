const assert=require('node:assert/strict');
const corpus=require('./corpus.json'),tests=require('./essais.json');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
const types=[...new Set(corpus.map(x=>x.attitude))];
assert.equal(types.length,6);
assert.equal(new Set([...corpus,...tests].map(t=>norm(t.phrase))).size,210);
assert(corpus.every(x=>x.motif&&x.phrase));
const f=require('./moteur.js')(corpus);
let total=0;
for(const attitude of types){
  assert.equal(corpus.filter(x=>x.attitude===attitude).length,30);
  const rows=tests.filter(x=>x.attitude===attitude);assert.equal(rows.length,5);
  let n=0;
  for(const t of rows){
    const r=f(t.phrase);
    if(r.attitude!==attitude)console.log('Écart',t.phrase, '>',r.attitude,'|',r.indice,'|',r.proche?.phrase);
    else n++;
  }
  total+=n;console.log(attitude,n+'/5');
}
assert.equal(f('...').attitude,'Indéterminée');
assert.equal(f('Tu veux que je prenne en charge la démo ?').attitude,'Solution');
console.log('Accords',total+'/30',Math.round(1000*total/30)/10+' %');
