const $=id=>document.getElementById(id);
const safe=str=>String(str).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const debut='Je dois finir les tests et préparer la démo pour demain. Je travaille déjà tous les soirs. Je me sens dépassée et je n’ose pas en parler au chef.';
const exemples=['Tu t’organises vraiment mal.','Tu te sens dépassée, c’est ça ?','Tu veux que je prenne en charge la démo ?'];
const types={
 Évaluation:['Porter un jugement','La réponse évalue la personne ou ce qu’elle a fait. Un jugement peut freiner la discussion.','Décrivez la situation sans attribuer de faute.'],
 Interprétation:['Supposer une cause','La réponse suggère une motivation que Salma n’a peut-être pas exprimée.','Présentez votre hypothèse comme une question que Salma peut corriger.'],
 Soutien:['Rassurer','La réponse cherche à réconforter. Salma peut encore avoir besoin de préciser ce qui lui pèse.','Avant de rassurer, reprenez un mot important pour elle.'],
 Enquête:['Demander un renseignement','Le bot voit une demande d’information. Une question peut aussi servir à vérifier une impression ou à proposer une aide.','Vérifiez si la question cherche un fait nouveau ou précise ce que Salma vient de dire.'],
 Solution:['Proposer une action','La réponse suggère une action. Un conseil peut être utile quand Salma le souhaite.','Demandez à Salma si elle veut une idée ou simplement être écoutée.'],
 Compréhension:['Vérifier le sens ou le ressenti','Le bot repère une reformulation. Salma peut la confirmer ou la corriger.','Laissez Salma préciser son point de vue avant de poursuivre.'],
 Indéterminée:['Hors du corpus','Le texte ne donne pas assez d’indices au bot pour proposer une attitude.','Reprenez une idée de Salma en une phrase complète en français.']
};
const reactions={
 Évaluation:['Je n’ai plus très envie d’en parler.','Je préfère en rester là pour le moment.','Je vais me débrouiller seule.'],
 Interprétation:['Je ne sais pas si c’est ça. Ce qui me pèse, ce sont les deux délais.','Je ne me reconnais pas vraiment dans cette explication.','Ce n’est pas tout à fait ce que j’essayais de dire.'],
 Soutien:['Merci. Je reste inquiète pour demain.','Merci d’être là. J’ai encore du mal à en parler au chef.','Merci, ça me fait du bien de savoir que tu es là.'],
 Enquête:['Il me reste deux tests et toute la préparation de la démo.','Le chef attend les deux livraisons demain matin.','Le point avec le chef est à neuf heures.'],
 Solution:['C’est une idée. J’aimerais d’abord t’expliquer ce qui me bloque.','Je pourrais essayer, mais j’hésite encore à lui parler.','Je vais y réfléchir. J’ai besoin d’un peu de temps.'],
 Compréhension:['Oui. J’ai surtout peur que le chef pense que je ne suis pas à la hauteur.','Merci de m’écouter. Je n’ai pas osé dire à l’équipe que je n’y arrivais plus.','J’y vois plus clair. Ce qui me pèse surtout, c’est de devoir l’annoncer toute seule.'],
 Indéterminée:['Je ne suis pas sûre de te suivre. Tu peux le dire autrement ?','Est-ce que tu peux préciser ce que tu veux dire ?','J’aimerais qu’on reprenne cette discussion plus tard.']
};
let tours=[],phrase='',vote='',message=debut;

const studio=$('stage').innerHTML;
function display(html){
 $('scene').innerHTML=html;
 $('progress').textContent='Tour '+Math.min(tours.length+1,3)+' sur 3';
 window.scrollTo(0,0);
}
function repondre(){
 display(`<div class="tag">${tours.length?'Salma poursuit':'Deux livraisons pour demain'}</div><blockquote>« ${safe(message)} »</blockquote>
 <label for="texte"><b>Que lui répondez-vous ?</b></label>
 <textarea id="texte" maxlength="260" rows="3" lang="fr" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Écrivez une phrase en français…"></textarea>
 <div class="row"><button id="exemple" class="ghost">Utiliser un exemple</button><span id="length" class="small"></span></div>
 <div class="row actions"><button id="ouvrir">Faire voter la classe</button><span class="small">Le bot attend le vote.</span></div>`);
 const t=$('texte');
 t.value=phrase;
 const rafraichir=()=>{$('length').textContent=t.value.length+' / 260';$('ouvrir').disabled=!/\p{L}/u.test(t.value)};
 rafraichir(); t.oninput=rafraichir;
 $('exemple').onclick=()=>{t.value=exemples[tours.length];rafraichir();t.focus()};
 $('ouvrir').onclick=()=>{phrase=t.value.trim();vote='';voter()};
}
function voter(){
 display(`<div class="tag">Réponse du volontaire</div><p class="sample">« ${safe(phrase)} »</p><h2>Quelle attitude reconnaissez-vous ?</h2>
 <p class="small">À main levée, choisissez l’attitude qui vous paraît dominante.</p>
 <div class="options">${Object.keys(types).slice(0,6).map(n=>`<button data-vote="${n}" aria-pressed="false">${n}<small>${types[n][0]}</small></button>`).join('')}</div>
 <div class="row"><button id="modifier" class="ghost">Modifier la phrase</button><button id="abstention" class="ghost" data-vote="Pas de consensus" aria-pressed="false">Pas de consensus</button></div>
 <div class="row actions"><button id="reveler" disabled>Révéler le choix du bot</button><strong id="choix"></strong></div>`);
 $('modifier').onclick=repondre;
 const options=[...document.querySelectorAll('[data-vote]')];
 options.forEach(btn=>btn.onclick=()=>{vote=btn.dataset.vote;options.forEach(b=>b.setAttribute('aria-pressed',b===btn?'true':'false'));$('choix').textContent=vote;$('reveler').disabled=false});
 $('reveler').onclick=reveler;
}
function reagir(r,i){
 const n=phrase.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 if(r.attitude==='Enquête'){
  if(r.incertain&&/demo/.test(n))return 'Tu veux savoir où j’en suis pour la démo ? Je n’ai pas encore pu la préparer.';
  if(/(combien|quels).*(tests|ticket)/.test(n))return 'Il me reste deux tests à finir, puis la démo à préparer.';
  if(/qui (t|a|est)/.test(n))return 'Le chef de projet m’a confié les deux tâches.';
  if(/depuis quand/.test(n))return 'Ça fait trois soirs que je travaille tard.';
  if(/demain|quand|quelle heure|date|delai/.test(n))return 'Les deux livraisons sont prévues demain à neuf heures.';
  if(/parle|preven|pourquoi|dit au/.test(n))return 'Non, je n’ai pas encore pu lui en parler. J’ai peur de le décevoir.';
 }
 if(r.attitude==='Évaluation'&&/bravo|bien fait|tu as raison/.test(n))return 'Merci. Ce qui me préoccupe encore, c’est de lui en parler.';
 if(r.attitude==='Compréhension'&&tours.at(-1)?.r.attitude==='Évaluation')return 'Merci de me laisser préciser. Ce que je redoute surtout, c’est la réaction de mon chef.';
 return reactions[r.attitude][i];
}
function reveler(){
 const r=classer(phrase),i=tours.length;
 message=reagir(r,i);
 const choix=safe(r.attitude);
 display(`<div class="tag">Vote de la classe : ${safe(vote)}</div>
 <p class="sample">« ${safe(phrase)} »</p><h2>Choix du bot : ${choix}</h2>
 <div class="hint">${r.incertain?'<span class="uncertain">Classement incertain. </span>':''}${types[r.attitude][1]}${r.autre?' Autre piste possible : '+safe(r.autre)+'.':''}
 ${r.proche?`<details><summary>Voir les indices du bot</summary><p>${r.indice?'Expression repérée après normalisation : « '+safe(r.indice)+' ». ':''}Exemple le plus proche pour cette attitude : « ${safe(r.proche.phrase)} » (${safe(r.proche.motif)}).</p></details>`:''}</div>
 <h3>Salma répond</h3><div class="reaction">« ${safe(message)} »</div>
 <button id="suite">${i===2?'Voir le bilan':'Tour suivant'}</button>`);
 tours.push({phrase,vote,r,message});
 $('suite').onclick=()=>{phrase='';vote='';tours.length===3?bilan():repondre()};
}
function bilan(){
 const n=tours.filter(t=>t.r.attitude==='Compréhension').length;
 const votes=tours.filter(t=>t.vote!=='Pas de consensus'&&t.r.attitude!=='Indéterminée');
 const accords=votes.filter(t=>t.r.attitude===t.vote).length;
 const a=tours.find(t=>t.vote!==t.r.attitude&&t.vote!=='Pas de consensus')||tours.find(t=>t.r.attitude!=='Compréhension')||tours[0];
 const titres=['Réponse','Vote de la classe','Choix du bot','Piste de discussion'];
 $('progress').textContent='Bilan des 3 tours';$('stage').className='bilan';
 $('stage').innerHTML=`<div class="row"><div><div class="tag">Score collectif</div><div class="big">${n} / 3</div></div>
 <div><h2>${votes.length?accords+' accord'+(accords>1?'s':'')+' sur '+votes.length+' vote'+(votes.length>1?'s comparables':' comparable'):'Aucun vote comparable'}</h2>
 <p>Un point par réponse classée « Compréhension ». Ce score ne mesure pas l’empathie.</p></div></div>
 <table><colgroup><col style="width:31%"><col style="width:18%"><col style="width:19%"><col style="width:32%"></colgroup><thead><tr>${titres.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${tours.map((t,i)=>'<tr>'+[safe(t.phrase).replace(/ ([!?])/g,' $1'),safe(t.vote),'<b>'+safe(t.r.attitude)+'</b>'+(t.r.incertain?'<div class="small uncertain">À discuter</div>':''),types[t.r.attitude][2]].map((x,j)=>'<td data-label="'+titres[j]+'">'+x+'</td>').join('')+'</tr>').join('')}</tbody></table>
 <p class="hint"><b>À discuter au tour ${tours.indexOf(a)+1}</b> · Quels mots ont guidé votre choix ? Comment Salma pourrait-elle corriger votre interprétation ?</p>
 <button id="encore">Effacer et recommencer</button>`;
 $('encore').onclick=effacer;window.scrollTo(0,0);
}
function effacer(){
 tours=[];phrase='';vote='';message=debut;
 $('stage').className='';$('stage').innerHTML=studio;repondre();
}
$('reset').onclick=effacer;
window.addEventListener('pagehide',effacer);
repondre();
