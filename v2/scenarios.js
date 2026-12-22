const $=id=>document.getElementById(id);
const safe=str=>String(str).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const types={
 Évaluation:['Porter un jugement','La réponse porte un jugement. La personne risque de se sentir évaluée et de se fermer.','Relevez un fait ou un ressenti sans attribuer de faute.'],
 Interprétation:['Supposer une cause','La réponse avance une cause ou une intention que votre collègue n’a pas forcément exprimée.','Demandez si votre hypothèse correspond à son expérience.'],
 Soutien:['Rassurer','La réponse tente de réconforter. Que faudrait-il écouter avant de rassurer ?','Reprenez la crainte exprimée avant de rassurer.'],
 Enquête:['Demander un renseignement','Le bot repère une demande d’information. Une question peut aussi offrir de l’aide.','Essayez de préciser le sens des mots de la personne.'],
 Solution:['Proposer une action','Le programme repère une proposition. Le conseil peut être utile si votre collègue le souhaite.','Vérifiez ce qui compte pour la personne avant de proposer une action.'],
 Compréhension:['Vérifier ce qu’on a compris','Le bot repère une reformulation. Elle laisse à l’autre la possibilité de préciser son idée.','Laissez le temps de confirmer ou de corriger vos mots.'],
 Indéterminée:['Indices insuffisants','Le vocabulaire ne permet pas de trancher. La classe peut proposer une lecture.','Essayez une phrase complète qui reprend un mot de votre collègue.']
};
const cases=[
{nom:'Salma',titre:'Surcharge de travail',role:'Développeuse',img:images[0],question:'Comment répondre à une collègue qui se sent dépassée ?',
 debut:'Je dois finir les tests et préparer la démo pour demain. Je travaille déjà tous les soirs. Je me sens dépassée et je n’ose pas en parler au chef.',
 ex:['Tu t’organises vraiment mal.','Tu te sens dépassée, c’est ça ?','Un coup de main pour les derniers tests ?'],
 pistes:['Tu te sens dépassée par ces deux livraisons, c’est ça ?','Si je comprends bien, tu travailles tard et tu hésites à en parler au chef.','Quand tu dis que tu n’oses pas en parler, tu crains sa réaction ?'],
 points:['Cette double échéance te pèse, c’est ça ?','Tu te sens sous pression à l’idée de prévenir ton chef, c’est ça ?','Si je comprends bien, tu voudrais pouvoir en parler sans te sentir jugée.'],
 rep:[
 ['Je n’ai plus très envie d’en parler.','J’ai déjà essayé de m’organiser. Je préfère arrêter là.','Je me sens jugée. J’ai besoin de prendre du recul.'],
 ['Ce qui me pèse, ce sont les deux délais.','J’hésite surtout à lui annoncer mon retard.','J’aimerais pouvoir donner mon point de vue.'],
 ['Merci. Je reste inquiète pour demain.','Merci, mais il faut encore prévenir le chef.','Ta présence me rassure un peu.'],
 ['Il me reste deux tests, puis la démo à préparer.','Le chef attend les deux livraisons demain matin.','Il me reste les derniers tests à faire.'],
 ['C’est une piste. Je voudrais d’abord expliquer ce qui me bloque.','Je pourrais essayer. J’ai surtout peur de décevoir mon chef.','Merci pour l’idée. Je vais réfléchir à ce que je peux déléguer.'],
 ['Oui. J’ai surtout peur que le chef pense que je ne suis pas à la hauteur.','Ce que je redoute surtout, c’est la réaction de mon chef.','J’y vois plus clair. J’aimerais pouvoir lui parler sans me sentir jugée.']
 ],facts:[[/combien|quels tests/,'Il me reste deux tests à finir et toute la démo à préparer.'],[/depuis quand/,'Cela fait trois soirs que je finis très tard.'],[/quand|heure|demain/,'Les deux livraisons sont prévues demain à neuf heures.'],[/qui /,'Le chef de projet m’a confié les deux tâches.']],
 fin:['C’est le délai qui te fait peur ?','En fait, c’est la réaction de l’équipe qui m’inquiète.','C’est la réaction de tes collègues qui te fait peur, c’est bien ça ?']},
{nom:'Amine',titre:'Conflit en réunion',role:'Développeur',img:images[1],question:'Comment écouter un collègue après un désaccord en réunion ?',
 debut:'Ma cheffe a avancé la livraison d’une semaine sans me consulter. En réunion, elle m’a coupé la parole. Je suis en colère et je dois la revoir demain.',
 ex:['Tu as eu tort de réagir comme ça.','Tu te sens écarté de la décision, c’est ça ?','Je peux t’accompagner à la réunion.'],
 pistes:['Tu sembles frustré de ne pas avoir pu expliquer tes contraintes.','Si je te suis, on a changé le délai et tu n’as pas pu donner ton avis.','Quand tu dis qu’elle t’a coupé la parole, tu veux dire que tu n’as pas pu expliquer le risque ?'],
 points:['Tu te sens mis à l’écart de la décision, c’est ça ?','Si je te suis, tu voudrais pouvoir expliquer ton avis calmement.','Tu veux dire que tu as surtout besoin d’être entendu ?'],
 rep:[
 ['J’ai déjà eu droit à des reproches ce matin. Je préfère me taire.','Je n’ai pas envie de me justifier encore.','Je préfère mettre fin à cette discussion.'],
 ['Je ne sais pas si c’est pour ça. Je voulais expliquer ce qui allait bloquer.','Tu me prêtes une intention. Laisse-moi préciser.','Ce que je cherche, c’est une discussion honnête.'],
 ['Merci. Je suis encore en colère.','Merci de m’écouter. Je ne sais toujours pas comment aborder la réunion.','Ça fait du bien de se sentir soutenu.'],
 ['Nous étions cinq en réunion.','Elle a changé la date hier matin.','Notre entretien est prévu à dix heures.'],
 ['Je vais y réfléchir. Je voudrais d’abord dire ce qui s’est passé.','Ça pourrait aider. J’ai peur qu’on me coupe encore.','Merci. J’aimerais préparer ce que je vais dire demain.'],
 ['Oui, le plus dur, c’est de ne pas avoir pu donner mon avis.','J’aimerais expliquer mon désaccord sans que la discussion s’envenime.','En mettant des mots dessus, je vois que je veux surtout être entendu.']
 ],facts:[[/combien|qui /,'Nous étions cinq, avec la cheffe de projet.'],[/quand|heure|revoir/,'Je la revois demain à dix heures.'],[/delai|date/,'La livraison passe du 21 au 14.'],[/dit |phrase/,'Elle m’a dit que la décision était déjà prise.']],
 fin:['C’est la nouvelle date qui te dérange ?','C’est surtout de n’avoir pas pu donner mon avis.','Tu aurais aimé pouvoir t’exprimer avant la décision, c’est ça ?']},
{nom:'Sara',titre:'Manque de confiance',role:'Analyste junior',img:images[2],question:'Comment accueillir les doutes d’une collègue avant son exposé ?',
 debut:'Un collègue a repéré une erreur dans mon tableau. Je l’ai corrigée, mais demain je présente les résultats à toute l’équipe. Je doute de mes capacités.',
 ex:['Ne t’inquiète pas, ça va aller.','Tu as l’air inquiète du regard de tes collègues.','Tu devrais répéter devant une amie.'],
 pistes:['Tu te sens moins sûre de toi depuis cette correction, c’est ça ?','Si je comprends bien, le tableau est corrigé mais tu redoutes encore la présentation.','Quand tu dis que tu doutes, tu parles des questions de tes collègues ?'],
 points:['Tu te sens inquiète à l’idée de présenter tes résultats, c’est ça ?','Si je comprends bien, tu crains de perdre tes moyens devant l’équipe.','Tu veux dire que tu aimerais parler de ton travail avec plus de confiance ?'],
 rep:[
 ['Ça me fait douter encore plus. Je préfère changer de sujet.','Je me sens jugée à nouveau.','Je vais garder mes doutes pour moi.'],
 ['Je ne me reconnais pas dans cette explication. Je redoute surtout demain.','Je ne sais pas. J’ai peur de rester bloquée devant eux.','J’aimerais pouvoir expliquer ce que je ressens moi-même.'],
 ['Merci. J’ai quand même peur de me tromper devant tout le monde.','Merci, mais je redoute les questions difficiles.','Ça m’encourage à essayer.'],
 ['J’avais inversé deux valeurs du tableau.','Toute l’équipe sera là demain.','J’ai dix minutes pour présenter les résultats.'],
 ['C’est une idée. L’erreur est corrigée, mais mes doutes restent.','Je pourrais essayer, si j’arrive à me lancer.','Merci. Je vais voir quelle répétition me conviendrait.'],
 ['Oui, une seule correction m’a fait douter de tout mon travail.','Ce qui me fait peur, c’est de perdre mes moyens devant l’équipe.','Je réalise que je peux expliquer la correction sans dévaloriser tout mon travail.']
 ],facts:[[/combien|duree/,'J’ai dix minutes devant une dizaine de personnes.'],[/quand|heure/,'La présentation est demain matin.'],[/qui /,'Mon collègue a repéré l’erreur en relisant mon tableau.'],[/erreur|chiffre|calcul/,'J’avais inversé deux valeurs. Je les ai remises dans le bon ordre.']],
 fin:['Tes chiffres sont encore faux ?','Les chiffres sont justes. Je crains de perdre mes moyens.','Tu as peur de bloquer devant l’équipe, c’est bien ça ?']}
];
let tours=[],phrase='',vote='',person=0,cas=cases[0],message=cas.debut,retry=false;
const cat=Object.keys(types);
function reaction(r,i,input,prev){
 const n=input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(r.attitude==='Indéterminée')return 'Je ne suis pas sûr'+(person===1?'':'e')+' de comprendre. Peux-tu le dire autrement ?';
 if(r.attitude==='Enquête'){
   const answer=cas.facts.find(([re])=>re.test(n));
   if(answer)return answer[1];
   if(r.incertain)return 'Tu veux savoir ce qu’il me reste à faire ? Je ne suis pas certain'+(person===1?'':'e')+' de bien comprendre ta question.';
 }
 if(r.attitude==='Évaluation'&&/bravo|courageux|bien fait|tu as raison|parfaitement/.test(n))return 'Merci. Est-ce que je peux préciser ce qui me préoccupe encore ?';
 const prefix=prev==='Évaluation'&&r.attitude==='Compréhension'?'Merci de me laisser préciser. ':'';
 return prefix+cas.rep[cat.indexOf(r.attitude)][i];
}
function suggestions(i){
 if(i===0)return cas.pistes;
 const prev=tours[i-1],r=(prev.retry||prev).r;
 const text=prev.last||prev.message;
 if(r.attitude==='Évaluation'&&!/^Merci/.test(text))return ['Tu as l’air de vouloir faire une pause, c’est ça ?','Si je comprends bien, ma réponse ne t’a pas aidé'+(person===1?'':'e')+' à en parler.','Quand tu dis ça, tu préfères qu’on reprenne cette discussion plus tard ?'];
 const item=text.replace(/^Merci de me laisser préciser\. /,'').replace(/^Oui,? /,'').replace(/[.?!]+$/,'');
 return [cas.points[i],cas.pistes[1], 'Quand tu dis « '+item+' », tu veux dire que '+(['la suite te préoccupe','tu voudrais pouvoir faire entendre ton point de vue','cette présentation te préoccupe encore'][person])+' ?'];
}
function pickTip(t,i){
 const r=t.r;
 const type=r.attitude==='Compréhension'?2:r.attitude==='Solution'||r.attitude==='Enquête'?1:0;
 return {style:['Reflet','Résumé','Clarification'][type],phrase:t.tips[type]};
}
