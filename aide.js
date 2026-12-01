/* aide.js — mode d'emploi de l'outil prof de gymnastique (lu par eps-aide.js) */
window.EPS_AIDE={appli:'Gymnastique · Prof',bouton:false,publics:[
{id:'prof',titre:'Professeur',chapitres:[
{t:'📋 Appel',html:`<ol>
<li>Onglet <b>Appel</b> : tout le monde est présent par défaut. <b>Touche un nom</b> : Absent → Inapte → Inapte partiel → Présent (rouge, orange, jaune). <b>Appui long</b> sur un nom : précisions (retard, oubli de tenue, absence justifiée, oubli d’envoi) et fiche de l’élève. « ✓ Appel terminé » enregistre les présents. Pointillés = statut proposé d’après ce qui est reçu. Absent et inapte sont toujours distincts.</li>
<li>Toucher le statut actif l’enlève. On peut changer à tout moment pendant le cours ; « Les non renseignés : présents » complète d’un coup.</li>
<li>Précisions cumulables : en retard, oubli de tenue, absence justifiée.</li>
<li>En gym, la séance est la <b>date du cours</b> (aujourd’hui par défaut, ou une date passée à compléter). Un élève « Inapte partiel » ou « Dispensé du cycle » dans sa fiche est proposé inapte partiel ou inapte. L’appel ne change pas la note.</li>
<li>Chaque appel est daté (le jour du premier appel de la séance) et gardé : changer de séance ou corriger plus tard n’efface rien. Tout reste sur l’appareil, hors connexion, et part dans la sauvegarde. « Exporter l’appel » : CSV de tout l’historique de la classe.</li>
<li><b>🙂 Bilan de fin de cours</b> (bouton en haut de l’écran Appel) : appréciation générale facultative de chaque élève — ☹ Pas bon, 🙁 Moyen, 🙂 Bien, 😃 Très bien. Un toucher, re-toucher pour l’enlever ou en choisir une autre. Gardée avec l’appel de la séance et dans le récapitulatif ; ce n’est ni une note ni une évaluation de compétence.</li>
</ol>`},
{t:'📷 QR du jour (à chaque cours)',html:`<ol>
<li>Chaque groupe le scanne <b>à chaque cours</b> (il n’y a pas de QR par séance : c’est le même chaque fois). Sans lui, un élève ne peut pas valider E un niveau ⚠️ (salto, trampoline E/F). Aucun code à taper. Tant qu’il n’est pas scanné, un bandeau orange le rappelle en haut de « Ma fiche ».</li>
<li>Début de cours : <span class="bouton">▦ QR du jour</span>. Chaque groupe le scanne : la séance s’ouvre pendant 2 heures. Il apporte en même temps vos P et la liste à jour.</li>
<li>Option de la classe : « QR du jour obligatoire pour valider E à tous les niveaux ».</li>
<li>Le QR ne vaut que ce jour-là. Pas d’écran en cours ? <b>▦ QR du jour en grand · 🖨 imprimer</b>, d’avance. Aucune connexion nécessaire.</li>
</ol>`},

{t:'Mise en place (une fois par classe)',html:`<ol>
<li><b>Premier cours</b> : Classe → « QR du jour » → <b>🖨 Affiche du premier cours</b>. Une page A4 avec les deux QR (installer l’appli, entrer dans la classe) et les étapes : affichez-la, les groupes s’installent seuls. Ce QR ouvre aussi la séance, le jour même seulement.</li>
<li><b>Réglages → Importer une liste Pronote</b> (xlsx, xls ou csv). Avec une colonne « Classe », plusieurs classes d’un coup.</li><li><b>Toutes les classes d’un coup</b> : le fichier fait par la page « Mes classes » du portail mon-EPS. <b>Élève arrivé en cours d’année</b> : collez « NOM Prénom » avec le nom de la classe → « Ajouter ces élèves ». Classe déjà présente : l’appli demande toujours « Ajouter » ou « Remplacer la liste ». Ensuite, faites rescanner le QR du jour.</li>
<li>Facultatif : <b>lien de dépôt Nuage</b> de la classe, et la case <b>barres asymétriques</b> (cachées par défaut).</li>
<li><span class="bouton">▦ QR du jour</span> : chaque tablette le scanne (appli élève → « QR du jour »).</li>
</ol><p class="astuce">Le QR du jour contient aussi les validations que vous connaissez : refaites-le scanner de temps en temps, il renvoie vos P sur les tablettes et permet à un groupe qui a oublié son code de retrouver ses niveaux.</p>`},
{t:'Pendant le cours',html:`<ul>
<li><b>Valider P devant l’élève</b> : il touche « 📲 Montrer au professeur » ; vous : À valider → <span class="bouton">📷 Valider un élève</span>, scannez son téléphone, <span class="bouton">✅ Valider P</span>. Votre écran affiche alors un QR de réponse signé : l’élève le scanne pour voir son P. Pressé ? Fermez : le P compte déjà, il descendra avec le QR du jour. <b>Seuls les P enregistrés dans votre outil comptent</b>, un téléphone ne peut pas en créer.</li>
<li><b>À valider</b> : les niveaux validés E par un camarade, pas encore P. Choisissez l’atelier où vous êtes (tour de gymnase), regardez l’élève, <span class="bouton">Valider P</span>. ⚡ = rafale de validations E (4 en moins de 10 min) : allez voir.</li>
<li><span class="bouton">🔄 Rotation des ateliers</span> (onglet Classe) : nombre de groupes, minutes par atelier, ateliers ouverts. Grand affichage avec compte à rebours et bip ; le QR de rotation affiche l’atelier en cours sur chaque tablette.</li>
<li><b>Par atelier</b> (onglet Classe) : qui est à quel niveau, 🎯 objectifs du jour, et les <b>critères les plus ratés</b> signalés par les observateurs.</li>
</ul>`},
{t:'Code secret oublié par un groupe',html:`<ul>
<li>Le groupe touche son carnet, puis <b>Code oublié ?</b> : un QR s’affiche.</li>
<li>Vous le scannez avec n’importe quel scanner de l’outil (<span class="bouton">📷 Valider un élève</span> ou <b>Recevoir → Scanner</b>) : le code à 4 chiffres s’affiche en grand. Dites-le au groupe.</li>
<li>Fonctionne pour les groupes qui ont scanné le QR du jour (version de novembre 2026) puis tapé leur code au moins une fois. La clé qui lit les codes est dans votre outil : gardez une sauvegarde à jour.</li>
</ul>`},
{t:'Fin du cours : recevoir',html:`<ul>
<li><b>Recevoir → Scanner</b> : la caméra reste ouverte, scannez les QR des groupes à la suite.</li>
<li>Ou <b>fichiers .json</b> des groupes, ou le dossier du Nuage téléchargé en <b>.zip</b>.</li>
<li><b>Bilan de séance</b> (même onglet) : validations E et P de chaque élève le jour choisi ; en rose, rien ce jour-là.</li>
</ul>`},
{t:'Note sur 20',html:`<ul>
<li><b>Items /16</b> : par atelier, le meilleur niveau validé P (A = 1 … F = 6 par défaut), meilleurs ateliers retenus, ramené sur 16. Réglable dans <b>Réglages → Barème</b>.</li>
<li><b>Participation /4</b> : proposée d’après les <b>observations justes</b> de l’élève (ses E confirmés ensuite par votre P). Modifiable dans sa fiche (0 à 4, ou Auto). * = proposée par l’appli.</li>
<li><b>Élève dispensé ou inapte</b> : dans sa fiche, <span class="bouton">Inapte partiel</span> puis cochez les ateliers non évalués (la note /16 se calcule sur les autres), ou <span class="bouton">Dispensé du cycle</span> : pas de note, « Disp » dans l’export et pour Pronote.</li>
<li>Fiche élève : note, quiz sécurité, objectif, enchaînement, <b>courbe de progression</b>, P à valider ou retirer d’un toucher.</li>
<li><span class="bouton">⬇ Export CSV</span>, <span class="bouton">📋 Notes pour Pronote</span> (une note par ligne, ordre NOM Prénom, à coller dans la colonne du devoir), <span class="bouton">🖨 Imprimer</span>.</li>
</ul>`},
{t:'Sauvegarde, démo, mise à jour',html:`<ul>
<li>Les données restent sur cet appareil. <b>Réglages → Sauvegarde</b> : téléchargez-la régulièrement.</li>
<li><b>Démo</b> (Réglages) : classe fictive de 24 élèves, vos données ne sont pas touchées. </li>
<li>Bandeau jaune « Nouvelle version » : <span class="bouton">Mettre à jour</span>.</li>
</ul>`},
{t:'Groupes et classes à corriger',html:`<ul><li><b>Par groupe</b> : chaque fiche reçue range ses élèves dans le groupe de la tablette (numéro 1 à 8). Pour les fiches reçues avant novembre 2026, les élèves arrivés dans la <b>même fiche</b> forment un groupe « Reconstitué ».</li>
<li><span class="bouton">✎ Organiser les groupes</span> : un menu devant chaque élève (Groupe 1 à 8, Aucun, Auto). « Garder les groupes actuels » numérote les groupes reconstitués.</li>
<li>Sur la fiche d’un élève, carte <b>Groupe et classe</b> : changer son groupe, ou le <b>déplacer dans une autre classe</b> (élèves de la classe « ? »). Choisissez son nom dans la liste : ses validations y sont réunies, rien n’est perdu. L’onglet « ? » disparaît quand il est vide.</li>
<li>Élève qui change vraiment de groupe : sur l’ancienne tablette « Retirer », sur la nouvelle « Ajouter un élève » avec le même nom. Votre choix manuel tient jusqu’à ce qu’une fiche plus récente arrive de sa tablette.</li></ul>`},
{t:'Personnages des élèves',html:`<ul><li>Chaque élève choisit un personnage gymnaste sur sa fiche ; il arrive avec la fiche du groupe (QR ou fichier).</li>
<li>Tableau de classe : vignette devant le nom. Fiche élève : le personnage animé, sa forme et le nombre débloqué.</li>
<li>Règle : 1 personnage au départ, +1 tous les 3 niveaux validés (E ou P), 12 en tout. La forme (taille, figure) suit le meilleur niveau validé <b>P</b> : A–B, C–D, E–F. Les P de cet outil font foi.</li></ul>`}

]}
]};
