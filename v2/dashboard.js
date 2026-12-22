const icons={
 sound:'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',
 theme:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
 mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0m-7 7v5m-4 0h8',
 file:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
demo:'M8 9h8m-8 4h5M7 19l-4 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3Z',
summary:'M4 19v-6m8 6V4m8 15V9M2 22h20',
tests:'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 2h6v5H9z M8 14l3 3 5-6',
full:'M3 9V4h5M16 4h5v5M3 15v5h5m8 0h5v-5',
shrink:'M8 3v6H2m14-6v6h6M8 21v-6H2m14 6v-6h6',
reset:'M3 11a9 9 0 1 1 1.5 6M3 4v7h7',
db:'M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0M3 6v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0',
porter:'M8 3h8l5 5v8l-5 5H8l-5-5V8Z M12 8v8M8.5 10l7 4m-7 0 7-4',
check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 12l3 3 5-6',
arrow:'M4 12h16m-6-6 6 6-6 6',
chevron:'m9 6 6 6-6 6',close:'M5 5l14 14M5 19 19 5',tick:'M4 12l5 5L20 6',
eye:'M2 12Q12-3 22 12 12 27 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
edit:'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.3',
example:'M3 6h18M3 12h13M3 18h8',
lock:'M6 11V8a6 6 0 0 1 12 0v3M4 11h16v10H4zm8 4v2',
plus:'M5 12h14M12 5v14'
};
const I=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const tabs=[['home','Tableau de bord'],['demo','Démonstration'],['summary','Bilan'],['tests','Tests et limites']];
const attitudes=Object.keys(types).slice(0,6);
const attitudesEx=['Tu t’organises mal.','Au fond, tu veux lui plaire.','Courage, ça va aller.','Combien de tests te reste-t-il ?','Demande un délai.','Tu te sens dépassée, c’est ça ?'];
const tests=jeux.map((x,i)=>{const r=classer(x.phrase);return {...x,r,i,ok:r.attitude===x.attitude}});
const bons=tests.filter(x=>x.ok).length;
const rate=Math.round(100*bons/tests.length);
const erreurs=tests.filter(x=>!x.ok);
const explanations={
 Interprétation:'La phrase attribue au collègue une intention, celle d’imposer son point de vue. Les mots « tu parles » évoquent un exemple de clarification du corpus.',
 Soutien:'Évoquer les erreurs des plus expérimentés peut rassurer. Les mots sont trop éloignés des exemples du corpus pour que le bot tranche.',
 Solution:'« Un coup de main » est une offre d’aide. Le point d’interrogation et le mot « tests » rapprochent la phrase d’une demande de renseignements.'
};
let section='home', phase='write', selectedError=Math.max(0,erreurs.findIndex(t=>t.attitude==='Solution'));
const main=$('main'),dialog=$('modal');

const button=(a,text,c='primary',end='')=>`<button class="${c}" data-act="${a}">${text}${end?I(end):''}</button>`;
const photo=()=>`<div class="photo"><img class="pic${person}" src="${cas.img}" alt="Illustration du scénario de ${cas.nom}"></div>`;
function home(){
 const action=tours.length===3?'Voir le bilan':tours.length||phrase?'Reprendre la démo':'Lancer la démo';
 const rows=attitudes.map((a,i)=>{
  const part=tests.filter(t=>t.attitude===a),ok=part.filter(t=>t.ok).length;
  return `<button class="bar" data-act="testset" data-idx="${i}" title="Examiner les phrases de test"><span>${a}</span><span class="track">${part.map((t,j)=>`<span class="${j<ok?'':'miss'}"></span>`).join('')}</span><b>${ok}/5</b></button>`;
 }).join('');
 return `<div class="titlebar"><h1>L’écoute active en pratique</h1><span class="course">LAG4011 <i></i> Fiche 3</span></div>
 <div class="cases">${cases.map((item,i)=>`<button data-act="choose" class="pick" data-idx="${i}" aria-pressed="${i===person}"><img class="face pic${i}" alt="" src="${item.img}"><span><strong>${item.nom}</strong><small>${item.titre}</small></span>${i===person?I('check'):I('chevron')}</button>`).join('')}</div>
 <div class="dash">
 <section class="case card">${photo()}<div class="story"><div><div class="overline">${cas.role}</div><h2>${cas.nom}</h2></div>
 <blockquote>« ${cas.debut} »</blockquote>${button(tours.length===3?'summary':'demo',action,'primary','arrow')}</div></section>
 <section class="card chart padded"><div class="hrow"><div><h2>Résultats des tests</h2><p class="small">${bons} accords sur ${tests.length} phrases inédites</p></div><button class="ring" aria-label="Ouvrir les tests" data-act="testset" style="--amount:${rate}%"><b>${rate} %</b></button></div>
 <div class="bars">${rows}</div>
 <div class="legend"><span><b></b>Classement attendu</span><span><b class="orange"></b>Écart à analyser</span></div></section>
 </div>
 <div class="refs"><button data-act="corpus">${I('db')} 180 phrases annotées ${I('chevron')}</button><button data-act="attitudes">${I('porter')} 6 attitudes de Porter ${I('chevron')}</button><button data-act="method">${I('info')} Méthode et confidentialité ${I('chevron')}</button></div>`;
}
function revealPanel(t){
 const a=t.retry||t, r=a.r, tip=pickTip(t);
 return `<div class="stack">${t.retry?`<div class="small">Au départ · ${t.r.attitude} &nbsp; / &nbsp; Vote initial · ${t.vote}</div>`:''}
 <p class="say">« ${safe(a.phrase)} »</p></div>
 ${pair(t.retry?'Premier essai':'Vote de la classe',t.retry?t.r.attitude:t.vote,t.retry?'Après reprise':'Choix du bot',r.attitude,r.incertain)}
 <p>${r.incertain?'<b>À discuter. </b>':''}${types[r.attitude][1]}</p>
 <div class="hint"><div class="hrow"><b>${cas.nom} répond</b>${button('sound',I('sound')+' Écouter','link compact')}</div><p>« ${safe(a.message)} »</p></div>
 <div class="actions spread">${button('indices','Indices','link','info')}${button('tip',t.retry?'Comparer':'Reformuler','outline','edit')}${button('next',tours.length===3?'Voir le bilan':'Tour suivant','primary','arrow')}</div>`;
}
function repeatPanel(t){
 const tip=pickTip(t),alt=t.retry||t;
 return `<div class="stack"><div class="overline">Premier essai · ${t.r.attitude}</div><p class="userquote">« ${safe(t.phrase)} »</p><p>${types[t.r.attitude][2]}</p></div>
 <div class="hint"><div class="hrow"><b>${tip.style} possible</b>${button('suggest','Utiliser','link','edit')}</div><p>« ${safe(tip.phrase)} »</p></div>
 <label for="again">Votre nouvelle formulation pour ${cas.nom}</label>
 <textarea id="again" spellcheck="false" autocomplete="off" maxlength="260" rows="2" placeholder="Si je comprends bien…"></textarea>
 <div class="actions spread">${button('back','Retour','outline')}<button data-act="compare" class="primary" disabled id="compare">Comparer les essais ${I('arrow')}</button></div>`;
}
function liveInfo(t){
 const a=t.retry||t;
 return `<div class="stack"><div class="overline">Vote initial de la classe · ${t.vote}</div>
 ${unit('Premier essai · '+t.r.attitude,safe(t.phrase),safe(t.message))}
 ${t.retry?unit('Après reprise · '+a.r.attitude,safe(a.phrase),safe(a.message)):''}
 ${unit('Conseil',types[a.r.attitude][2])}</div>`;
}
function stats(){
 const data=tours;
 const counts=cat.map(k=>data.filter(t=>t.r.attitude===k).length);
 let s=0,f=0;
 const series=data.map(t=>[s+=+(t.r.attitude==='Compréhension'),f+=+((t.retry||t).r.attitude==='Compréhension')]);
 const votes=data.filter(t=>t.vote!=='Pas de consensus'&&t.r.attitude!=='Indéterminée');
 const agree=votes.filter(t=>t.vote===t.r.attitude).length;
 return {data,counts,series,s,f,votes:votes.length,agree,retries:data.filter(t=>t.retry).length};
}
const colors=['#008473','#995bba','#4261b5','#d27829','#ca4d63','#387fa8','#758991'];
function graph(a){
 let total=0;
 const stripes=a.counts.map((n,i)=>{const lo=total;total+=n*100/a.data.length;return n?colors[i]+' '+lo+'% '+total+'%':''}).filter(Boolean).join(',');
 const lines=[0,1].map(j=>[[33,110],...a.series.map((p,i)=>[33+98*(i+1),110-30*p[j]])]);
 const points=lines.map((l,j)=>`<polyline fill="none" stroke="${j?'#038d79':'#c67726'}" stroke-width="${j?4:7}" ${j?'':'stroke-dasharray="5 4"'} points="${l.map(x=>x.join(',')).join(' ')}"/>${l.map(([x,y])=>`<circle fill="${j?'#038d79':'#c67726'}" cx="${x}" cy="${y}" r="${j?4:6}"/>`).join('')}`).join('');
 return `<div class="graphs"><article class="card"><h3>Attitudes du premier essai</h3>
 <div class="donutrow"><div class="dough" style="background:conic-gradient(${stripes})"><strong>${a.data.length}</strong></div>
 <div class="legendlist">${a.counts.map((n,i)=>n?`<span><i style="background:${colors[i]}"></i>${cat[i]} · ${n}</span>`:'').join('')}</div></div>
 </article><article class="card"><h3>Score cumulé par tour</h3>
 <svg class="plot" viewBox="0 0 362 143" role="img" aria-label="${a.series.map((x,i)=>'Tour '+(i+1)+' avant '+x[0]+' après '+x[1]).join('. ')}">
 ${[0,1,2,3].map(n=>`<path d="M33 ${110-30*n}H328" stroke="currentColor" opacity=".16"/><text x="8" y="${115-30*n}">${n}</text>${n?`<text x="${33+98*n}" y="135" text-anchor="middle">Tour ${n}</text>`:''}`).join('')}${points}</svg>
 <div class="legendlist twin"><span><i style="background:#c67726"></i>Initial · ${a.s}/${a.data.length}</span><span><i style="background:#038d79"></i>Final · ${a.f}/${a.data.length}</span></div></article>
 <article class="card"><h3>Vote et bot</h3><strong class="bigvalue">${a.votes?a.agree+' / '+a.votes:'—'}</strong><p>${a.votes?'accords sur les votes comparables':'Aucun vote comparable'}</p><small>${a.retries} reprise${a.retries===1?'':'s'} sur ${a.data.length} tour${a.data.length>1?'s':''}</small></article></div>`;
}
function summary(){
 if(!tours.length)return `<div class="titlebar"><h1>Bilan de la classe</h1></div><section class="card padded empty">${I('summary')}<h2>En attente du premier échange</h2><p>Les résultats apparaîtront ici après le vote et la révélation du choix du bot.</p>${button('demo','Dialoguer avec '+cas.nom,'primary','arrow')}</section>`;
 const a=stats();
 const rows=tours.map((t,i)=>`<tr><td><button class="link" data-act="detail" data-idx="${i}">${i+1}. ${safe(t.phrase)}</button></td>
 <td data-label="Vote initial">${t.vote}</td><td data-label="Bot initial">${t.r.attitude}</td>
 <td data-label="Après reprise">${t.retry?'<span class="badge">'+t.retry.r.attitude+'</span>':'Sans reprise'}</td></tr>`).join('');
 return `<div class="titlebar"><div><h1>Bilan de la classe</h1><p class="small">${cas.nom} · Un point par réponse classée « Compréhension ». Sans reprise, le score initial reste inchangé.</p></div>${button('pdf','Exporter en PDF','outline','file')}</div>
 ${graph(a)}<div class="card tablecard"><table><thead><tr><th>Réponse initiale</th><th>Vote de la classe</th><th>Choix du bot</th><th>Après reprise</th></tr></thead><tbody>${rows}</tbody></table></div>
 <div class="actions spread">${button('reform','Trois façons de reformuler','link','chevron')}${button(tours.length===3?'tests':'demo',tours.length===3?'Analyser les erreurs':'Continuer la démo','primary','arrow')}</div>`;
}

function demo(){
 if(tours.length===3 && phase!=='reveal')return summary();
 const active=phase==='reveal'?tours.length:tours.length+1;
 const last=tours.at(-1);
 const context=phase==='reveal'?last.context:message;
 const steps=[1,2,3].map(n=>`${n>1?'<i></i>':''}<span class="step ${active===n?'active':active>n?'done':''}">${active>n?I('tick'):n}</span>`).join('');
 let panel='';
 if(retry){panel=repeatPanel(last)}else if(phase==='write'){
 panel=`<div class="stack"><div class="overline">Réponse du volontaire</div>
 <h2><label for="text">Que répondez-vous à ${cas.nom} ?</label></h2><p class="small">Une phrase en français, sans nom ni détail personnel. Chacun peut passer son tour.</p></div>
 <div class="stack"><textarea id="text" rows="3" maxlength="260" autocomplete="off" spellcheck="false" placeholder="Écrivez votre réponse…">${safe(phrase)}</textarea>
 <div class="hrow">${button('example',I('example')+' Utiliser un exemple','link')}<span id="count" class="small">${phrase.length} / 260</span></div></div>
 <div class="actions spread">${button('attitudes','Les 6 attitudes','outline')}${button('dictate',I('mic')+' Dicter','outline')}<button data-act="openVote" class="primary" id="openVote" ${/\p{L}/u.test(phrase)?'':'disabled'}>Faire voter la classe ${I('arrow')}</button></div>
 <p class="small status">${I('lock')} Le micro reste coupé sans votre accord.</p>`;
 } else if(phase==='vote'){
 panel=`<div class="stack"><div class="overline">Réponse du volontaire</div><p class="say">« ${safe(phrase)} »</p></div>
 <div class="hrow"><h3>Quelle attitude reconnaissez-vous ?</h3>${button('edit','Modifier','link','edit')}</div>
 <div class="options">${attitudes.map((a,i)=>`<button class="option" data-act="vote" data-idx="${i}" aria-pressed="${vote===a}"><span class="num">${i+1}</span><span>${a}<small>${types[a][0]}</small></span></button>`).join('')}</div>
 <div class="actions spread"><button class="outline compact" data-act="vote" data-idx="6" aria-pressed="${vote==='Pas de consensus'}">Pas de consensus</button>
 <button class="primary" data-act="reveal" id="reveal" ${vote?'':'disabled'}>Révéler le choix du bot ${I('eye')}</button></div>`;
 } else {
 panel=revealPanel(last);
 }
 return `<div class="titlebar"><h1>${retry?'Deuxième essai':phase==='vote'?'Vote de la classe':phase==='reveal'?(person===1?'Réaction d’Amine':'Réaction de '+cas.nom):'Dialogue avec '+cas.nom}</h1>
 <div class="steps" aria-label="Tour ${active} sur 3">${steps}</div></div>
 <div class="split"><section class="card salma">${photo()}<div class="padded"><div class="hrow"><div class="overline">${cas.nom} · Tour ${active}/3</div>${button('context',I('sound')+' Écouter','link compact')}</div>
 <blockquote>« ${safe(context)} »</blockquote></div></section><section class="card stage padded">${panel}</section></div>`;
}
function pair(label,a,label2,b,warn=false){
 return `<div class="choices"><div><small>${label}</small><strong>${safe(a)}</strong></div><div class="${warn?'off':'bot'}"><small>${label2}</small><strong>${safe(b)}</strong></div></div>`;
}
function analysisPage(){
 const t=erreurs[selectedError];
 return `<div class="titlebar"><div><h1>Pourquoi le bot se trompe-t-il ?</h1>
 <p class="subtitle">${bons} classements sur ${tests.length} correspondent à nos annotations de référence.</p></div>
 ${button('testset','Les 30 tests','outline','chevron')}</div>
 <section class="results">
 <article class="card padded"><div class="overline">Les trois écarts du test</div>
 <div class="exampleList">${erreurs.map((x,i)=>`<button class="outline" data-act="err" data-idx="${i}" aria-pressed="${selectedError===i}">${x.attitude}</button>`).join('')}</div>
 <p class="quote">« ${safe(t.phrase)} »</p>${pair('Notre annotation',t.attitude,'Choix du bot',t.r.attitude,true)}
 <p>${explanations[t.attitude]}</p>
 <div class="actions">${button('why','Voir les indices du bot','link','info')}</div>
 </article>
 <article class="card padded"><h2>Comment le bot classe une phrase</h2>
 <div class="stack"><h3>1. Les exemples</h3><p>Le corpus contient 180 réponses fictives en français, avec 30 exemples pour chaque attitude de Porter.</p></div>
 <div class="stack"><h3>2. Les indices</h3><p>Le programme compare les mots et les paires de mots. Des expressions comme « tu devrais » renforcent la catégorie « Solution ».</p></div>
 <div class="stack"><h3>3. Les limites</h3><p>Le bot ne connaît ni le ton de la voix ni l’intention réelle. Ces 30 phrases fictives ne suffisent pas pour prévoir les résultats en classe.</p></div>
 <div class="rule actions spread">${button('method','Méthode et limites','link','info')}${button('end','Conclusion','primary','arrow')}</div>
 </article></section>`;
}
function openModal(title,content){
 dialog.innerHTML=`<div class="modalhead"><h2 id="modalTitle">${title}</h2><button class="icon" data-act="close" aria-label="Fermer">${I('close')}</button></div><div class="modalcontent">${content}</div>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
const unit=(title,copy,small='',cls='')=>`<div class="unit ${cls}"><h3>${title}</h3><p>${copy}</p>${small?'<span class="small">'+small+'</span>':''}</div>`;
function inspect(r){
 return `<div class="stack"><span class="overline">${r.incertain?'Choix incertain':'Attitude détectée'}</span><h2>${r.attitude}</h2></div>
 ${r.indice?unit('Expression repérée','« '+safe(r.indice)+' »','Après normalisation du texte.'):''}
 ${r.proche?unit('Exemple le plus proche dans cette catégorie','« '+safe(r.proche.phrase)+' »',safe(r.proche.motif)):''}
 ${r.autre?'<p>Autre piste possible : <b>'+safe(r.autre)+'</b></p>':''}
 <p>${types[r.attitude][2]}</p>`;
}
function dataset(testMode,idx){
 let select=`<div class="hrow"><select id="filter" aria-label="Filtrer les attitudes">${(testMode?['Tous les tests','Les trois erreurs']:[]).concat(attitudes).map((a,i)=>{
 const n=i-(testMode?2:0);
 return `<option value="${n}" ${idx===n?'selected':''}>${a}</option>`;
 }).join('')}</select><span class="small">${testMode?'Phrases distinctes du corpus':'30 phrases par attitude'}</span></div>`;
 const list=testMode?tests.filter(t=>idx===-2||idx===-1&&!t.ok||t.attitude===attitudes[idx]).map(t=>unit('« '+safe(t.phrase)+' »',`Référence · ${t.attitude} &nbsp; / &nbsp; Bot · ${t.r.attitude}`,t.ok?'Classement attendu':'Écart à analyser',t.ok?'':'missed')):
 corpus.filter(t=>t.attitude===attitudes[idx]).map((t,i)=>unit(`${i+1}. ${safe(t.phrase)}`,safe(t.motif)));
 openModal(testMode?'Les 30 phrases de test':'Corpus de 180 phrases',select+list.join(''));
 $('filter').onchange=e=>{dataset(testMode,Number(e.target.value));$('filter').focus({preventScroll:true})};
}
function render(s=section){
 stopVoice();if(dialog.open)dialog.close();
 if(s==='demo'&&tours.length===3&&phase!=='reveal'){
  openModal('Les trois tours sont terminés', '<p>Vous pouvez consulter le bilan ou effacer les réponses pour commencer une nouvelle démonstration.</p><div class="actions end">'+button('summary','Voir le bilan','outline')+button('reset','Nouvelle démo')+'</div>');return;
 }
 section=s;
 $('nav').innerHTML=tabs.map(([key,label])=>`<button data-act="${key}" ${s===key?'aria-current="page"':''}>${I(key)}${label}</button>`).join('');
 main.className='wrap '+s;
 main.innerHTML=({home,demo,summary,tests:analysisPage})[s]();
 for(const el of main.querySelectorAll('blockquote,.quote,.hint p,.say')){
  el.textContent=el.textContent.replace(/« /g,'«\u00a0').replace(/ ([»!?])/g,'\u00a0$1');
 }
 $('reset').hidden=!(tours.length||phrase);
 if($('text'))$('text').oninput=e=>{phrase=e.target.value;$('openVote').disabled=!/\p{L}/u.test(phrase);$('count').textContent=phrase.length+' / 260';$('reset').hidden=!(tours.length||phrase)};
 if($('again'))$('again').oninput=()=>{const check=x=>x.normalize('NFC').trim().toLowerCase().replace(/[^\p{L}0-9]/gu,'');$('compare').disabled=!/\p{L}/u.test($('again').value)||check($('again').value)===check(tours.at(-1).phrase)};
 window.scrollTo(0,0);
}
function resetAll(){
 retry=false;tours=[];message=cas.debut;phrase='';vote='';phase='write';selectedError=Math.max(0,erreurs.findIndex(t=>t.attitude==='Solution'));render('home');
}
function fullLabel(){
 const active=document.fullscreenElement;
 const txt=active?'Quitter':'Plein écran';
 $('full').title=active?'Quitter le plein écran':txt;$('full').setAttribute('aria-label',$('full').title);
 $('full').innerHTML=I(active?'shrink':'full')+'<span>'+txt+'</span>';
}
function toast(txt){$('notice').textContent=txt;$('notice').hidden=false;setTimeout(()=>$('notice').hidden=true,4500)}
document.addEventListener('fullscreenchange',fullLabel);
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-act]');
 if(!b||b.disabled)return;
 const a=b.dataset.act,i=Number(b.dataset.idx);
 if(tabs.some(t=>t[0]===a))return render(a);
 switch(a){
 case 'full':
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{toast('Utilisez la touche F11 du navigateur pour le plein écran.')}break;
 case 'close':dialog.close();break;
 case 'reset':
  openModal('Effacer la session ?',`<p>Les phrases et les votes de la classe seront supprimés. Les exemples et les résultats des tests resteront disponibles.</p><div class="actions end">${button('close','Annuler','outline')}${button('confirm','Effacer et revenir à l’accueil')}</div>`);break;
 case 'confirm':resetAll();break;
 case 'attitudes':
  openModal('Les six attitudes de Porter','<div class="samplegrid">'+attitudes.map((k,j)=>unit((j+1)+'. '+k,types[k][0],'« '+attitudesEx[j]+' »')).join('')+'</div><p class="small">Plusieurs attitudes peuvent apparaître dans une phrase. Retenez celle qui vous paraît dominante.</p>');break;
 case 'corpus':dataset(false,0);break;
 case 'testset':dataset(true,Number.isInteger(i)?i:-2);break;
 case 'example':$('text').value=cas.ex[tours.length];$('text').dispatchEvent(new Event('input'));$('text').focus();break;
 case 'openVote':
  if(!/\p{L}/u.test(phrase)||phase!=='write')return;
  phase='vote';phrase=phrase.trim();vote='';render();break;
 case 'edit':phase='write';vote='';render();$('text').focus();break;
 case 'vote':
  vote=attitudes[i]||'Pas de consensus';
  document.querySelectorAll('[data-act="vote"]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('reveal').disabled=false;break;
 case 'reveal':{
  if(!vote||phase!=='vote'||tours.length>=3)return;
  const r=classer(phrase),context=message;
  const prev=tours.at(-1),tips=suggestions(tours.length);
  message=reaction(r,tours.length,phrase,(prev?.retry||prev)?.r.attitude);tours.push({phrase,vote,r,message,context,tips});
  phase='reveal';render();break;
 }
 case 'next':phase='write';vote='';phrase='';render(tours.length===3?'summary':'demo');break;
 case 'indices':openModal('Indices du classement',inspect((tours.at(-1).retry||tours.at(-1)).r));break;
 case 'why':openModal('Indices du classement',inspect(erreurs[selectedError].r));break;
 case 'err':selectedError=i;render();break;
 case 'detail':openModal('Tour '+(i+1),liveInfo(tours[i]));break;
 case 'reform':openModal('Trois façons de reformuler',cas.pistes.map((p,j)=>unit(['Reflet du ressenti','Résumé des faits','Clarification du sens'][j],'« '+p+' »')).join(''));break;
 case 'choose':
  if(person===i)return;
  if(tours.length||phrase)openModal('Changer de scénario ?',`<p>La nouvelle conversation avec ${cases[i].nom} effacera la session en cours.</p><div class="actions end">${button('close','Annuler','outline')}<button class="primary" data-act="switch" data-idx="${i}">Changer et effacer</button></div>`);
  else{person=i;cas=cases[i];resetAll()}break;
 case 'switch':person=i;cas=cases[i];resetAll();break;
 case 'tip':if(tours.at(-1).retry)openModal('Avant et après',liveInfo(tours.at(-1)));else{retry=true;render()}break;
 case 'back':retry=false;render();break;
 case 'suggest':$('again').value=pickTip(tours.at(-1)).phrase;$('again').dispatchEvent(new Event('input'));$('again').focus();break;
 case 'compare':{
  const t=tours.at(-1),v=$('again').value.trim(),r=classer(v),prev=tours.at(-2);
  message=reaction(r,tours.length-1,v,(prev?.retry||prev)?.r.attitude);
  t.retry={phrase:v,r,message};retry=false;render();break;
 }
 case 'theme':document.body.classList.toggle('night');b.setAttribute('aria-pressed',String(document.body.classList.contains('night')));break;
 case 'pdf':openModal('Exporter le bilan',`<p>Le rapport contient les scores anonymes et des conseils, sans les phrases des volontaires. Le fichier restera sur cet appareil après la séance.</p><div class="actions end">${button('close','Annuler','outline')}${button('download','Télécharger le PDF','primary','file')}</div>`);break;
 case 'download':report();dialog.close();break;
 case 'context':readAloud(phase==='reveal'?tours.at(-1).context:message);break;
 case 'sound':readAloud(message);break;
 case 'dictate':dictate();break;
 case 'localInstall':installPack();break;
 case 'listen':listen();break;
 case 'halt':stopVoice();dialog.close();break;
 case 'method':openModal('Fonctionnement et limites',
  unit('Traitement dans le navigateur','Les réponses et votes restent en mémoire. Le micro demande un accord explicite et utilise uniquement la dictée locale si elle est disponible. Le bilan PDF facultatif ne contient que des résultats anonymes et des conseils.')+
  unit('Classement des phrases','Une variante de TF-IDF donne plus de poids aux termes rares. La similarité cosinus mesure la proximité des réponses. Des règles renforcent certaines attitudes.')+
  unit('Réactions des personnages','Le vote ne modifie pas le classement. Les répliques sont écrites à l’avance et dépendent du scénario, du tour, de l’attitude et de certains mots. La reprise remplace le résultat final du tour sans modifier le vote initial.')+
  unit('Amélioration proposée','Faire annoter de nouveaux dialogues par deux personnes séparément. Comparer leurs avis et tester le programme sur des formulations inédites.'));break;
 case 'end':openModal('Et si '+cas.nom+' nous corrigeait ?',unit('Première hypothèse','« '+cas.fin[0]+' »')+unit(cas.nom,'« '+cas.fin[1]+' »')+
  '<p class="userquote">Comment montrer que vous avez entendu cette précision ?</p><details><summary>Proposition de reformulation</summary><p>« '+cas.fin[2]+' »</p></details>'+
  '<div class="actions spread">'+button('close','Retour','outline')+button('reset','Terminer la session','primary','tick')+'</div>');break;
 }
});
$('theme').innerHTML=I('theme');
dialog.addEventListener('close',()=>{if(!dialog.open)stopVoice()});

window.addEventListener('pagehide',resetAll);
$('reset').innerHTML=I('reset');fullLabel();render();
