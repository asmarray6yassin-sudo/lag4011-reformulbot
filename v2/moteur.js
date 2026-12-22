/* Classifieur pédagogique. Le corpus en mémoire est reconstruit à chaque chargement. */
function entrainer(corpus) {
  const normaliser = texte => texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/œ/g,"oe").replace(/[^a-z0-9 ]/g," ").trim().replace(/\s+/g," ");
  const categories = [...new Set(corpus.map(x=>x.attitude))];
  const traits = texte => {
    const mots = normaliser(texte).split(" ").filter(Boolean);
    const termes = mots.filter(m=>m.length>2 && !/^(les|des|ton|tes|une|que|sur|pour|avec|est|pas|son|ses|aux|chef|projet|dans|tout)$/.test(m));
    return [...new Set([...termes, ...mots.slice(1).map((m,i)=>mots[i]+" "+m)])];
  };
  const freq = new Map();
  corpus.forEach(x=>traits(x.phrase).forEach(t=>freq.set(t,(freq.get(t)||0)+1)));
  function vecteur(texte){
    const vec=new Map();
    let norme=0;
    for(const t of traits(texte)){
      const poids=(1+Math.log((1+corpus.length)/(1+(freq.get(t)||0))))*(t.includes(" ")?1.25:1);
      vec.set(t,poids); norme+=poids*poids;
    }
    return {vec,norme:Math.sqrt(norme)||1};
  }
  const exemples=corpus.map(x=>({...x,...vecteur(x.phrase)}));
  // Indices linguistiques explicites, en complément des ressemblances lexicales.
  const indices=[
    /\b(tu aurais du|tu aurais pu|tu es nulle|tu exageres|c est ta faute|de ta faute|tu as (bien fait|eu tort|raison|mal)|pas (serieu[xs]e?|professionnelle?)|tu (t organises|geres) (vraiment )?mal|tu te plains|bravo|tu es trop|irresponsable|inadmissible|incompetente?|c est mal|t es nulle)\b/,
    /\b(au fond|en realite|en fait tu|c est parce que|tu cherches|ton probleme|ton perfectionnisme|tu (fais ca|acceptes tout) pour|tu manques de|tu veux (surtout|vraiment)|a mon avis|derriere ce|tu as peur de decevoir|parce que tu|tu ne sais pas dire non)\b/,
    /\b(t inquiete|t en fais pas|rassure toi|courage|tiens bon|ca va aller|ca ira|je (suis la|crois en toi|te soutiens)|tu peux compter|tu vas y arriver|tu n es pas seule|ca va s arranger|tout va bien|je suis avec toi|on est avec toi|ne stresse pas|garde espoir)\b/,
    /^(qui|quoi|que |qu est ce|qu as|combien|pourquoi|comment|depuis quand|quand|quel|quelle|quels|quelles|ou en|as tu|a quelle|est ce que tu as|tu as deja|il reste quoi)\b/,
    /\b(tu devrais|tu pourrais|tu (dois|n as qu a)|je te conseille|il (faut|faudrait)|a ta place|essaie de|demande (un|une|lui|de|au|a)|parles? (a|au|lui|en)|prends (un|une|du)|pourquoi (ne )?pas|et si (on|tu)|on pourrait|on devrait|fais (une|un|le)|je peux (faire|prendre)|previens|delegue|commence par|la solution)\b/,
    /\b(si je (te )?(comprends|suis)|j ai bien compris|c est (bien )?ca|tu (te sens|as l air|sembles|veux dire|ressens)|tu te sens|quand tu dis|en resume|si je resume|ce que j entends|autrement dit|ca te pese|je me trompe|j ai l impression que tu te sens|tu voudrais dire|je comprends que tu|je sens que tu)\b/
  ];
  return function classer(phrase) {
    const n=normaliser(phrase), cible=vecteur(phrase);
    // Les questions de clarification et les offres d’aide ont aussi un point d’interrogation.
    const offre=n.match(/\b((?:tu veux|veux tu|souhaites tu|aimerais tu) que je|je peux|puis je|on peut|propose lui|je propose|ca te dirait de)\b/)?.[0];
    const verif=n.match(/\b(si je te suis|c est (?:bien )?ca|je me trompe|est ce bien ce que|dis moi si j ai bien compris|quand tu (?:parles|dis)|ce qui te pese)\b/)?.[0];
    const supplement=[
      /\b(tu n aurais pas du|tu aurais mieux fait|tu es (?:trop|nul|nulle|mauvais|mauvaise|incapable|paresseux|paresseuse|incompetent|incompetente)|tu as (?:eu )?tort)\b/,
      /\b(c est pour|tu desires surtout|tu as besoin de prouver|par peur de|tu caches|cela prouve que)\b/,
      /\b(crois en toi|ne te decourage pas|tout va bien se passer|je suis de ton cote|ce n est pas grave)\b/,
      /^(de combien|a qui|a quel|y a t il|peux tu me dire|est ce que|avez vous|as tu|que s est)/,
      /\b(mieux vaut|delegue|propose|organise|fixe|prepare|montre lui|parles en|il vaut mieux)\b/,
      /\b(tu te (?:sens|sentais)|tu as l impression|tu crains|tu as donc|ce qui t inquiete|tu ressens|ce qui te fait peur)\b/
    ];
    const parCategorie=categories.map((attitude,j)=>{
      const proches=exemples.filter(x=>x.attitude===attitude).map(x=>{
        let dot=0;
        for(const [t,w] of cible.vec) dot+=w*(x.vec.get(t)||0);
        const sim=dot/(x.norme*cible.norme);
        return {sim,phrase:x.phrase,motif:x.motif};
      }).sort((a,b)=>b.sim-a.sim);
      let indice=n.match(indices[j])?.[0]||n.match(supplement[j])?.[0]||"";
      if(j===4&&offre)indice=offre;
      if(j===5&&verif)indice=verif;
      if(j===3&&verif)indice='';
      const force=(j===4&&offre)||(j===5&&verif);
      const score=proches[0].sim+0.28*proches[1].sim+0.12*proches[2].sim+(force?1.08:indice?0.66:0)+(j===3 && !offre && !verif && phrase.includes("?")?0.11:0);
      return {attitude,indice,score,proche:proches[0]};
    }).sort((a,b)=>b.score-a.score);
    const [a,b]=parCategorie;
    if(a.score<0.13) return {attitude:"Indéterminée",incertain:true,indice:"",proche:null,autre:null};
    const conflit=parCategorie.some(t=>t.indice&&t.attitude!==a.attitude&&!(t.attitude==='Enquête'&&(offre||verif)));
    return {...a,incertain:a.score<0.38||a.score-b.score<0.18||conflit,autre:b.score>0.34&&(conflit||a.score-b.score<0.6)?b.attitude:null};
  };
}
if(typeof module!=="undefined")module.exports=entrainer;
