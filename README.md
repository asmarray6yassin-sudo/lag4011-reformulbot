# ReformulBot

**LAG4011, fiche 3 · École Polytechnique Privée d’Agadir**

Un atelier pour pratiquer l’écoute active en classe et comparer les réponses du groupe à celles du bot.

## Lancer la démonstration

Sur GitHub, ouvrez [ReformulBot.html](./ReformulBot.html), puis cliquez sur **Download raw file**. Ouvrez le fichier téléchargé dans un navigateur récent. Tout tient dans ce fichier, même le portrait et le corpus. Aucun serveur, compte, accès Internet ou logiciel supplémentaire n’est nécessaire pour jouer les trois tours. Pour projeter sur grand écran, utilisez F11 sous Windows.

Salma est une développeuse fictive. Elle doit terminer les tests et préparer une démo pour demain. Le groupe s’entraîne à vérifier ce qu’elle veut dire.

1. Demandez l’accord de trois volontaires. Chacun peut passer son tour. Invitez le premier à proposer une phrase en français sans nom ni détail personnel.
2. Tapez la phrase et choisissez **Faire voter la classe**. Le bouton **Utiliser un exemple** donne une phrase de secours si personne ne souhaite participer.
3. Organisez un vote à main levée. Choisissez l’attitude majoritaire ou **Pas de consensus**. Le vote ne change jamais la prédiction.
4. Cliquez sur **Révéler le choix du bot**. Comparez les deux lectures, ouvrez les indices si utile et lisez la réplique de Salma. Le volontaire suivant répond à cette nouvelle réplique.
5. Au troisième tour, affichez le bilan. Comparez le vote avec l’hypothèse du bot, puis cliquez sur **Effacer la session**. Les réponses et les votes ne quittent pas la mémoire de la page. Le programme n’enregistre ni l’image ni le son.

## Interpréter le bilan

Le score collectif ajoute un point par réponse classée « Compréhension » sur les trois tours. Une formulation incertaine classée dans cette catégorie compte aussi. Le nombre d’accords avec la classe est indépendant de ce score. Il exclut les votes sans consensus et les prédictions indéterminées.

Les exemples intégrés permettent une répétition. Si la classe choisit Évaluation, Compréhension puis Solution, le bot propose Évaluation, Compréhension puis Enquête. Le groupe obtient 1 point sur 3 et le bot rejoint 2 votes sur 3. La dernière phrase est une offre d’aide formulée comme une question.

## Comment le programme fonctionne

- `corpus.json` réunit 96 phrases fictives, 16 par attitude. Chaque entrée donne une phrase, l’attitude choisie et une justification courte. Dans la catégorie Compréhension, le motif indique reflet, résumé ou clarification. Les exemples reprennent les six attitudes de la fiche 3. Quand deux lectures se défendent, la référence privilégie la fonction dominante dans le scénario.
- `moteur.js` construit en mémoire les vecteurs de mots et de paires de mots adjacents. La pondération TF-IDF utilise une présence binaire et atténue l’effet des termes fréquents. La similarité cosinus compare la phrase aux exemples. Par attitude, les trois meilleures similarités reçoivent les poids 1, 0,28 et 0,12. La présence d’un indice linguistique ajoute 0,66 et un point d’interrogation ajoute 0,11 à Enquête. Ces paramètres sont des choix de conception.
- Le bot retient la catégorie la mieux placée. Un score inférieur à 0,13 donne « Indéterminée ». En dessous de 0,38 ou avec un écart inférieur à 0,18 entre les deux premières attitudes, le bot signale une incertitude. Ces scores internes ne sont pas des probabilités.
- `interaction.js` gère le vote, les répliques écrites à l’avance et le bilan. La réponse varie selon l’attitude, le tour et certains mots. Le classement ignore les tours précédents, le ton et les gestes. `interface.html` et `salma.jpg` sont les fichiers sources de l’interface.
- `essais.json` contient 18 phrases distinctes des 96 exemples. Elles ont été rédigées pour ce même scénario. L’essai reproduit 15 accords avec les références proposées. Les trois écarts concernent une intention supposée, une offre d’aide et un reflet de la charge de travail. Cette série ne permet pas d’estimer la précision en classe.

## Refaire les tests ou modifier le projet

Pour développer, ouvrez un terminal dans ce dossier avec Node.js installé. Aucun paquet npm à télécharger.

```sh
node test.cjs
node assembler.cjs
```

La première commande compare les 18 sorties aux références et vérifie la composition du corpus. La seconde reconstruit le fichier autonome après modification des sources. Conservez l’ordre des six groupes du corpus, car les indices linguistiques s’y réfèrent. Ouvrez ensuite **ReformulBot.html** et rechargez la page.

## Références et réalisation

- École Polytechnique Privée d’Agadir, LAG4011, *Fiches mini-projets*, cadre général p. 1 et fiche 3 p. 3.
- [Chlorofil, les attitudes relationnelles de Porter, p. 12](https://chlorofil.fr/fileadmin/user_upload/02-diplomes/referentiels/secondaire/btsa/info-communes/m11/btsa-tc-m11-ress-conduiteaccompagnant.pdf#page=12).
- [Olivier Roustant, Formation Écoute active, Académie de La Réunion, p. 25](https://medias.ac-reunion.fr/fileadmin/ANNEXES-ACADEMIQUES/02-MISSIONS-ACADEMIQUES/mission-tutorat/livret-boi__te_a___outils_FO_E__coute_Active.pdf#page=25).
- Scénario, code et exemples fictifs préparés avec l’aide de ChatGPT. Portrait original de Salma créé avec ImageGen. Les annotations restent des propositions à discuter en équipe.
