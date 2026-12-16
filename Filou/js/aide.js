/* Filou lit — aide en ligne pour les parents (V4).
   Ouverte par le bouton ❓ (accueil et carte), d'un simple toucher : ce n'est que de la lecture.
   Texte en HTML simple ; aucun prénom ni donnée personnelle (fichier publié). */
"use strict";

var FILOU_AIDE = `
<div class="bloc"><h2>Premiers pas</h2>
  <ol class="aide-liste">
    <li><b>Le bon navigateur.</b> Sur iPad, iPhone et Mac : Safari. Sur PC : Chrome. Ce sont eux qui savent écouter l'enfant lire à voix haute.</li>
    <li><b>Sur iPad, une icône comme une vraie application.</b> Dans Safari, bouton Partager (le carré avec une flèche) › « Sur l'écran d'accueil ». Le jeu s'ouvre alors en plein écran.</li>
    <li><b>Autoriser le micro</b> quand le navigateur le demande, la première fois que Filou écoute. Il faut une connexion internet pour l'écoute.</li>
    <li><b>Régler le jeu dans l'espace parent</b> : appui long (2 secondes) sur ⚙️, en haut à droite de la carte. Indiquez le prénom de l'enfant, puis choisissez le <b>point de départ</b> : la dernière leçon vue en classe, ou un peu avant.</li>
    <li><b>Laisser jouer</b> : l'enfant touche « Jouer », puis le niveau qui brille. Une dizaine de minutes par jour suffit ; Filou propose une pause au bout de 12 minutes.</li>
  </ol>
</div>

<div class="bloc"><h2>Comment ça marche</h2>
  <p><b>Les mondes et les niveaux.</b> Le jeu suit l'ordre des leçons de la méthode « J'apprends à lire avec Sami et Julie » (Hachette) : un niveau par leçon, regroupés en mondes (le jardin, la forêt, la plage…). Les flèches ◀ ▶ changent de monde. Chaque monde se termine par un gardien, qui révise tout le monde.</p>
  <p><b>Un niveau</b> enchaîne 8 petits jeux : écouter et trouver une syllabe, la fabriquer, lire un mot et trouver son image, lire à voix haute à Filou, écrire un mot dicté… Un mot n'apparaît jamais avant que l'enfant ait appris tous ses sons.</p>
  <p><b>Les étoiles.</b> 1 étoile (la moitié des points) suffit pour ouvrir le niveau suivant ; 3 étoiles dès 90 %. On peut rejouer un niveau autant qu'on veut. Il n'y a jamais de punition : après deux essais, Filou montre la réponse.</p>
  <p><b>Les croquettes et la maison.</b> Chaque bonne réponse rapporte des croquettes. Avec elles, l'enfant décore la chambre de Filou (bouton 🏠 Maison) et lui achète des accessoires. Rien ne se perd si l'enfant ne joue pas.</p>
  <p><b>Les défis « Ne confonds pas »</b> (médaillons dorés à côté du chemin) : pour les sons qu'on mélange souvent (f/v, p/b, d/b, on/an…). Ils sont en plus du chemin et ne bloquent rien.</p>
  <p><b>Lire à voix haute.</b> Dans « Dis-le à Filou », l'enfant lit un mot ou une phrase ; Filou écoute tout seul et souligne les mots reconnus. Il est indulgent. Sans micro ou sans internet, ce jeu est remplacé par un jeu de lecture silencieuse.</p>
  <p><b>L'espace parent</b> (appui long sur ⚙️) :</p>
  <ul class="aide-liste">
    <li><b>Point de départ</b> : le niveau où l'enfant commence. Ceux d'avant restent ouverts.</li>
    <li><b>Plafond</b> (facultatif) : la dernière leçon vue en classe. Les niveaux suivants restent fermés (🏫 « Bientôt en classe ») jusqu'à ce que vous l'avanciez. Utile pour ne pas prendre d'avance sur la maîtresse ; sinon, choisissez « Aucun plafond ».</li>
    <li><b>Voix</b> : choix de la voix et de la vitesse.</li>
    <li><b>Suivi</b> : étoiles, temps de jeu, dernières erreurs, ce que Filou a entendu, confusions de sons.</li>
  </ul>
</div>

<div class="bloc"><h2>Questions fréquentes</h2>
  <details><summary>Filou n'entend rien, ou dit « Pas d'internet pour l'écoute ».</summary>
    <p>Vérifiez le navigateur (Safari sur iPad et Mac, Chrome sur PC), la connexion internet et l'autorisation du micro (Réglages › Safari › Micro sur iPad). Sur Mac, la dictée doit être activée : Réglages Système › Clavier › Dictée. Chrome sur Mac ne sait pas écouter : prenez Safari. En attendant, le jeu reste jouable sans écoute.</p></details>
  <details><summary>La voix prononce mal une syllabe.</summary>
    <p>Les voix des appareils lisent parfois une syllabe seule comme un sigle. Le jeu les corrige, mais certaines voix restent imparfaites. Essayez une autre voix dans l'espace parent (les voix « améliorées » de l'iPad sont les meilleures) ; le bouton « Écouter toutes les syllabes » permet de vérifier.</p></details>
  <details><summary>Pourquoi des cadenas sur les niveaux ?</summary>
    <p>Un niveau s'ouvre quand le précédent est réussi (1 étoile). Pour ouvrir directement un niveau plus loin, changez le point de départ dans l'espace parent.</p></details>
  <details><summary>Un niveau porte une école 🏫 ou « Bientôt en classe ».</summary>
    <p>C'est le plafond : il est atteint. Avancez-le dans l'espace parent quand la classe a vu la leçon suivante, ou choisissez « Aucun plafond ».</p></details>
  <details><summary>Mon enfant est en avance (ou en retard) sur le jeu.</summary>
    <p>Espace parent › Point de départ : choisissez la leçon voulue et touchez « Appliquer » deux fois. Les étoiles déjà gagnées sont gardées.</p></details>
  <details><summary>Peut-on jouer sur plusieurs appareils ?</summary>
    <p>Oui, mais la progression est enregistrée dans le navigateur de chaque appareil : elle ne passe pas de l'un à l'autre. Mieux vaut jouer toujours sur le même. Effacer les données du navigateur efface aussi la progression.</p></details>
  <details><summary>Plusieurs enfants peuvent-ils jouer ?</summary>
    <p>Une seule progression par navigateur. Pour un deuxième enfant, utilisez un autre appareil ou un autre navigateur.</p></details>
  <details><summary>Quelles données sortent de l'appareil ?</summary>
    <p>Aucun compte, aucune publicité. Le prénom et la progression restent dans le navigateur. Seule la voix de l'enfant, pendant « Dis-le à Filou », est envoyée au service de reconnaissance vocale du navigateur (Apple pour Safari, Google pour Chrome), comme pour une dictée.</p></details>
  <details><summary>Faut-il la méthode « Sami et Julie » ?</summary>
    <p>Non, mais le jeu suit son ordre des sons. Avec une autre méthode, choisissez le point de départ selon les sons déjà vus.</p></details>
</div>
`;
