# ReformulBot 2.0

LAG4011, fiche 3. Un atelier d’écoute active de trois tours pour comparer l’avis d’une classe avec les choix d’un programme de classement en français.

## Ouvrir l’atelier

Téléchargez `index.html` avec le bouton **Download raw file**, ouvrez-le dans un navigateur récent puis cliquez sur **Plein écran**. Cette page contient les illustrations, le corpus, les tests et le programme. La saisie au clavier fonctionne sans réseau, compte ou installation.

Trois scènes fictives sont disponibles. Salma a deux livraisons à terminer. Amine sort d’un conflit avec sa cheffe. Sara doute de ses capacités avant une présentation. Choisir un autre scénario pendant la séance demande de confirmer l’effacement des réponses en cours.

## Animer les trois tours

1. Choisissez un personnage puis **Lancer la démo**. Les trois volontaires peuvent passer leur tour. Invitez chacun à répondre au dernier message en une phrase en français. Tout le texte est projeté, sans nom ni détail privé.
2. **Faire voter la classe** affiche les six attitudes de Porter. Faites voter à main levée, choisissez la majorité ou **Pas de consensus**, puis **Révéler le choix du bot**. La classe vote avant le calcul pour préserver son jugement.
3. Lisez la réaction du personnage et ouvrez **Indices** pour discuter de la décision. **Reformuler** permet un deuxième essai par tour. Rédigez une nouvelle phrase ou choisissez **Utiliser**, puis **Comparer les essais**. Le vote et le résultat initiaux restent intacts. La reprise détermine la suite de la conversation.
4. Passez au **Tour suivant**. Le **Bilan** évolue dès la première révélation. Après trois tours, comparez les scores, cliquez sur une phrase pour revoir les deux essais et discutez des écarts dans **Tests et limites**.
5. À la fin, utilisez la flèche circulaire puis confirmez l’effacement. Recharger la page efface aussi la séance.

## Exemple reproductible

Choisissez Salma. Pour une répétition, utilisez **Utiliser un exemple** au début de chaque tour et simulez successivement les votes Évaluation, Compréhension et Solution. Au premier tour seulement, utilisez la reformulation proposée. Le score initial vaut 1/3 et le score après reprise 2/3. Deux votes sur trois correspondent au premier classement du bot. « Un coup de main pour les derniers tests ? » est une offre d’aide que le programme prend pour une enquête. En classe, enregistrez les votes réels.

Le graphique circulaire décrit les premières réponses. Les courbes montrent le nombre cumulé de réponses classées Compréhension avant et après les reprises. Un tour sans reprise garde le même résultat. Le taux d’accord exclut les tours sans majorité ou au classement indéterminé. Ce score vise la pratique de la reformulation et ne mesure pas l’empathie.

## Fonctionnement

- `corpus.json` contient 180 phrases fictives annotées, 30 par attitude, avec leur justification. Le tableau de bord permet de les parcourir. Les 96 exemples initiaux ont été complétés par 84 formulations.
- `moteur.js` normalise le texte. Une variante de TF-IDF pondère les mots et paires de mots par leur rareté. La similarité cosinus compare la réponse aux exemples. Par catégorie, les trois plus fortes similarités reçoivent les poids 1, 0,28 et 0,12. Les règles ajoutent 0,66 ou 1,08 pour certains indices explicites. Un point d’interrogation peut ajouter 0,11 à Enquête. Des règles reconnaissent les offres d’aide et la vérification de sens. Les coefficients sont des choix de conception. Ce programme ne fait pas appel à un modèle de langage distant.
- Le bot choisit la catégorie la mieux classée. Un score inférieur à 0,13 donne Indéterminée. Sous 0,38, en cas d’écart inférieur à 0,18 entre les deux premiers scores ou en présence d’indices concurrents, il signale une incertitude. Ces scores internes ne correspondent pas à des probabilités.
- `scenarios.js` choisit une réplique écrite à l’avance selon la situation, le tour, l’attitude et certains mots. Les suggestions tiennent compte de la situation et du dernier échange. Le classement de chaque phrase reste indépendant du vote et du ton de la voix.
- `dashboard.js`, `dashboard.html`, `dashboard.css` et `atelier.css` gèrent l’interface et les graphiques. `media.js` gère l’audio et l’export PDF. Les illustrations fictives du projet ont été créées avec ImageGen.

## Confidentialité et accessibilité

La saisie, le classement et le bilan restent en mémoire dans le navigateur. Le site n’enregistre aucun son, n’utilise pas la caméra et n’envoie pas les phrases à un serveur. La lecture **Écouter** utilise une voix française locale si elle est installée. **Dicter** demande un accord explicite pour chaque phrase et nécessite une reconnaissance française locale compatible. Le navigateur peut proposer d’installer son module linguistique avec accès Internet. Aucune dictée distante n’est utilisée en secours. En cas de refus ou d’indisponibilité, utilisez le clavier.

Le bouton en forme de lune change le contraste. Le rapport PDF facultatif contient des résultats anonymes et un conseil générique, sans transcription ni nom de participant. Le fichier téléchargé reste sur le poste après la remise à zéro. Gardez uniquement des rapports issus d’une répétition fictive.

## Refaire les tests

Avec Node.js, depuis ce dossier, sans paquet externe, lancez les commandes suivantes.

```sh
node test.cjs
node assembler.cjs
```

La première commande contrôle les effectifs et l’absence de doublons après normalisation, puis compare les 30 phrases de `essais.json` aux annotations du projet, cinq par attitude. La seconde régénère la page autonome après modification des sources.

Le programme retrouve 27 annotations sur 30. Il confond une attribution d’intention avec un reflet, ne tranche pas pour une tentative de réconfort et classe une offre d’aide en enquête. Les exemples fictifs restent proches des scénarios. Ce petit contrôle interne ne prédit pas les résultats d’une autre classe. Deux personnes pourraient annoter séparément de nouveaux dialogues et discuter les phrases qui mêlent plusieurs attitudes.

Références pour les fonctions vocales sur [MDN, Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API) et [MDN, voix locale](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService).
