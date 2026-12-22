let rec=null,timer=null,voiceToken=0;
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
const optionsFR={langs:['fr-FR'],processLocally:true};
function stopVoice(){
 ++voiceToken;clearTimeout(timer);
 const active=rec;rec=null;
 if(active)try{active.abort()}catch{}
 if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel();
}
function readAloud(text){
 const active=window.speechSynthesis?.speaking;
 stopVoice();if(active)return;
 const tts=window.speechSynthesis;
 if(!tts||!window.SpeechSynthesisUtterance)return toast('La lecture audio est indisponible dans ce navigateur.');
 const voice=tts.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('fr'));
 if(!voice)return toast('Aucune voix française locale. Ajoutez une voix française à votre appareil ou lisez le texte à voix haute.');
 const u=new SpeechSynthesisUtterance(text);u.voice=voice;u.lang=voice.lang;u.rate=.95;
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast('Impossible de lire le message sur cet appareil.')};
 tts.speak(u);
}
window.speechSynthesis?.getVoices();
const unavailable=()=>openModal('Dictée locale indisponible','<p>Le navigateur ne propose pas la dictée française sur cet appareil. Le micro reste coupé. Vous pouvez écrire la phrase au clavier.</p>'+button('close','Retour au clavier'));
async function dictate(){
 stopVoice();const id=voiceToken;
 if(!Speech?.available||!('processLocally' in Speech.prototype))return unavailable();
 try{
  const state=await Speech.available(optionsFR);if(id!==voiceToken||!$('text'))return;
  if(state==='downloadable'&&Speech.install)return openModal('Langue française',`<p>Le navigateur doit télécharger le module de dictée française avant le premier essai. Le micro restera coupé pendant le téléchargement.</p><div class="actions end">${button('close','Annuler','outline')}${button('localInstall','Installer le module')}</div>`);
  if(state==='downloading')return toast('Installation en cours. Réessayez après le téléchargement.');
  if(state!=='available')return unavailable();
  openModal('Accord du volontaire',`<p>Le volontaire doit donner son accord avant chaque dictée. Le navigateur traite une phrase en français sur cet appareil. Elle sera visible à l’écran. Aucune voix n’est conservée par le site.</p><p>La dictée remplace la saisie actuelle. Utilisez uniquement le scénario fictif.</p><div class="actions end">${button('close','Continuer au clavier','outline')}${button('listen','J’accepte et je dicte','primary','mic')}</div>`);
 }catch{if(id===voiceToken)unavailable()}
}
async function installPack(){
 const id=voiceToken;
 try{
  const task=Speech.install(optionsFR);
  openModal('Installation en cours','<p>Le navigateur installe le module français. Réessayez « Dicter » à la fin du téléchargement.</p>'+button('close','Retour au clavier'));
  const ok=await task;if(id===voiceToken&&dialog.open){dialog.close();toast(ok?'Module installé. Cliquez sur Dicter.':'Installation impossible. Utilisez le clavier.')}
 }catch{if(id===voiceToken)unavailable()}
}
function listen(){
 stopVoice();
 try{
  const r=new Speech();r.processLocally=true;
  if(!r.processLocally)return unavailable();
  r.lang='fr-FR';r.interimResults=false;r.continuous=false;rec=r;
  const finish=msg=>{if(rec!==r)return;rec=null;clearTimeout(timer);dialog.close();toast(msg)};
  r.onresult=e=>{
   if(rec!==r||!$('text')||!dialog.open)return;
   const tx=e.results?.[0]?.[0]?.transcript?.trim();
   if(!tx)return finish('Aucun texte reconnu. Réessayez au clavier.');
   $('text').value=tx.slice(0,260);$('text').dispatchEvent(new Event('input'));
   finish('Vérifiez la transcription avant de lancer le vote.');
  };
  r.onerror=()=>finish('Impossible de transcrire. Vérifiez le micro ou utilisez le clavier.');
  r.onend=()=>finish('Dictée terminée sans transcription. Utilisez le clavier.');
  openModal('Écoute en cours','<p>Dictez une phrase. Le micro s’arrête après votre réponse ou après 20 secondes.</p>'+button('halt','Couper le micro','outline'));
  timer=setTimeout(()=>{if(rec===r){stopVoice();dialog.close();toast('Le micro est coupé.')}},20000);
  r.start();
 }catch{stopVoice();unavailable()}
}
// PDF autonome. Les seules entrées issues du jeu sont les compteurs et catégories.
// Les phrases saisies et les votes individuels restent hors du fichier.
function report(){
 const {counts,data,s,f,votes,agree,retries,series}=stats();
 if(!data.length)return;
 const n=data.length;
 const ink='0.08 0.16 0.23',green='0 0.42 0.36',fog='0.29 0.37 0.43';
 const cp={'’':146,'«':171,'»':187,'œ':156,'–':150,'•':149};
 const hex=s=>Array.from(s,ch=>(cp[ch]||(ch.codePointAt(0)<256?ch.codePointAt(0):63)).toString(16).padStart(2,'0')).join('');
 let commands='';
 const write=(x,y,txt,sz=12,bold=false,c=ink)=>commands+=`BT /F${bold?2:1} ${sz} Tf ${c} rg ${x} ${842-y} Td <${hex(String(txt))}> Tj ET\n`;
 const rect=(x,y,w,h,col)=>commands+=`${col} rg ${x} ${842-y-h} ${w} ${h} re f\n`;
 rect(0,0,595,127,'0.9 0.96 0.94');
 write(42,37,'REFORMULBOT 2.0     /     LAG4011     /     FICHE 3',11,true,green);
 write(42,76,'Bilan collectif de la séance',25,true);
 write(42,103,cas.nom+'   /   '+cas.titre+'   /   '+n+' tour'+(n>1?'s':'')+' sur 3',13);
 [[42,'Score initial',s+' / '+n],[221,'Score final',f+' / '+n],[389,'Accords avec la classe',votes?agree+' / '+votes:'Aucun vote']].forEach(([x,l,v])=>{write(x,163,l,12,true,fog);write(x,199,v,24,true,green)});
 write(42,228,'Un point par réponse classée « Compréhension ». Un tour sans reprise garde son score.',11);
 write(42,246,'Les accords excluent les tours sans consensus et les classements indéterminés.',11);
 write(42,286,'Attitudes des premières réponses',16,true);
 counts.forEach((v,i)=>{let y=314+23*i;write(42,y,cat[i]);rect(201,y-9,282,9,'0.90 0.93 0.92');if(v)rect(201,y-9,282*v/n,9,green);write(508,y,v+' / '+n,11,true)});
 write(42,502,'Évolution du score cumulé',16,true);
 write(42,530,'Tour',11,true,fog);write(160,530,'Avant reprise',11,true,fog);write(313,530,'Après reprise',11,true,fog);write(462,530,'Nouvel essai',11,true,fog);
 series.forEach(([a,b],i)=>{const y=556+24*i;write(45,y,i+1);write(161,y,a);write(315,y,b);write(465,y,data[i].retry?'Oui':'Non')});
 write(42,646,'Piste pour la prochaine conversation',16,true);
 const dominant=counts.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0])[0][1];
 const lines=[types[cat[dominant]][2],'« '+cas.pistes[0]+' »'];
 let py=674;
 for(const l of lines){
 let row='';for(const word of l.split(' ')){if(row.length+word.length>76){write(42,py,row,12);row='';py+=18}row+=word+' '}write(42,py,row,12);py+=21;
 }
 rect(42,764,510,1,'0.7 0.8 0.77');write(42,788,'Rapport anonyme. Le score ne mesure pas l’empathie.',11,true,green);
 write(42,806,'Le PDF ne contient ni les phrases saisies ni les noms des participants.',10,false,fog);
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 1 /Kids [3 0 R] >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',...['Helvetica','Helvetica-Bold'].map(x=>`<< /Type /Font /Subtype /Type1 /Encoding /WinAnsiEncoding /BaseFont /${x} >>`),`<< /Length ${commands.length} >>\nstream\n${commands}endstream`];
 let pdf='%PDF-1.4\n',offsets=[];objects.forEach((v,i)=>{offsets.push(pdf.length);pdf+=(i+1)+' 0 obj\n'+v+'\nendobj\n'});
 const start=pdf.length;
 pdf+='xref\n0 7\n0000000000 65535 f \n'+offsets.map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n';
 const url=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'})),a=document.createElement('a');
 a.href=url;a.download='Bilan-ReformulBot-'+cas.nom+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
