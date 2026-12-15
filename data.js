const POLES=[
 {id:'comp',n:'Compréhension',c:'var(--p4)'},
 {id:'mem',n:'Retenir et retranscrire',c:'var(--p2)'},
 {id:'emo',n:'Gestion des émotions',c:'var(--p3)'},
 {id:'auto',n:'Autonomie',c:'var(--p1)'},
 {id:'att',n:'Attitude générale',c:'var(--p5)'}];
const PC=Object.fromEntries(POLES.map(p=>[p.id,p]));
const MET=[['1','1 · très calme'],['2','2 · calme'],['3','3 · agité'],['4','4 · tendu'],['5','5 · crise']];
/* Fiche du jour : chaque champ a une définition de comptage */
const F={
 comp:[
  {k:'cons',t:'pair',l:"Consignes observées et comprises du premier coup",a:'Observées',b:'Comprises',h:"Observée : toute consigne de travail donnée à la classe ou à ⟦E⟧. Comprise du premier coup : il commence la bonne action sans répétition ni reformulation de votre part."},
  {k:'ref',t:'num',l:"Consignes redites seul avec ses mots",h:"Parmi les consignes observées : quand vous demandez « Qu'est-ce que tu dois faire ? », il répond juste sans aide."},
  {k:'aid',t:'num',l:"Demandes d'aide spontanées",h:"Il signale seul qu'il n'a pas compris (mot, main levée, carton), sans que vous le sollicitiez."}],
 mem:[
  {k:'t2',t:'pair',l:"Test des 2 minutes",a:'Tests faits',b:'Réussis',h:"Dites une phrase de 6 à 8 mots liée au cours. Lancez un minuteur de 2 minutes. Demandez-lui de la redire. Réussi = le sens est juste. Visez 3 à 5 tests par jour."},
  {k:'t10',t:'pair',l:"Test des 10 minutes avec indice",a:'Tests faits',b:'Réussis',h:"Même chose après 10 minutes ; vous pouvez montrer le dessin ou le pictogramme fait au départ. Visez 1 à 3 tests par jour."},
  {k:'lect',t:'num',u:'secondes',l:"Carte de 10 mots : temps de lecture",h:"Une seule lecture de la carte de 10 mots fréquents (même carte toute la semaine). Laissez vide si non faite."},
  {k:'dev',t:'ch',l:"Devoirs notés dans l'agenda",h:"Il recopie lui-même ; une aide = vous montrez la ligne au tableau.",o:[['s','Seul'],['a1','Avec 1 aide'],['a2','Avec plus d’aide'],['n','Pas notés'],['x','Pas de devoirs']]}],
 emo:[
  {k:'mm',t:'ch',l:"Météo du matin",h:"⟦E⟧ montre lui-même son niveau. S'il ne le fait pas, notez ce que vous observez.",o:MET},
  {k:'ma',t:'ch',l:"Météo de l'après-midi",h:"Même échelle. Laissez vide le mercredi après-midi.",o:MET},
  {k:'cri',t:'num',l:"Crises",h:"Cris, pleurs, refus bruyant, objet jeté ou sortie sans autorisation, pendant plus d'une minute."},
  {k:'crid',t:'num',u:'min',l:"Durée de la plus longue crise",h:"Laissez vide s'il n'y a pas eu de crise."},
  {k:'pau',t:'num',l:"Pauses demandées (carte ou mot)",h:"Chaque fois qu'il demande une pause au lieu d'exploser."},
  {k:'calm',t:'num',l:"Retours au calme seul",h:"Il redescend en moins de 5 minutes avec sa stratégie (respiration, objet), sans votre intervention."}],
 auto:[
  {k:'seul',t:'num',u:'min',l:"Minutes seul en classe",h:"Temps où vous êtes hors de sa portée (fond de la classe ou dehors) et où il reste calme et au travail. Chronométrez avec un minuteur. 30 min par jour = 100 % du score."},
  {k:'mat',t:'pair',l:"Matériel sorti seul",a:'Cours suivis',b:'Matériel seul',h:"Il sort le bon matériel dans les 3 premières minutes du cours, sans rappel."},
  {k:'dem',t:'pair',l:"Démarrer seul",a:'Consignes de travail',b:'Démarré < 2 min',h:"Il commence le travail moins de 2 minutes après la consigne, sans relance."},
  {k:'prof',t:'num',l:"Consignes du professeur faites sans relais",h:"Il exécute une consigne du professeur sans que vous la répétiez. 3 par jour = 100 %."},
  {k:'oral',t:'num',l:"Participations orales",h:"Doigt levé, réponse ou question à voix haute."},
  {k:'aide',t:'ch',l:"Niveau d'aide le plus utilisé aujourd'hui",h:"Voir l'aide graduée dans le Guide AESH.",o:[['1','Attendre'],['2','Geste'],['3','Indice oral'],['4','Montrer'],['5','Faire avec']]}],
 att:[
  {k:'bloc',t:'pair',l:"Blocs de 10 minutes de concentration",a:'Blocs observés',b:'Tenus',h:"Minuteur de 10 min. Tenu = assis et sur la tâche au moins 8 minutes sur 10."},
  {k:'rap',t:'num',l:"Rappels à la règle nécessaires",h:"Chaque fois que vous ou le professeur devez intervenir sur le comportement. Moins, c'est mieux."},
  {k:'cam',t:'num',l:"Échanges positifs avec un camarade",h:"Travail à deux, jeu ou conversation calme d'au moins une minute."},
  {k:'pret',t:'ch',l:"Arrivé prêt",h:"Cartable du jour, agenda et trousse complets à l'arrivée.",o:[['o','Oui'],['n','Non']]}]};
const MAT=[['fr','Français'],['ma','Mathématiques'],['hg','Histoire-Géo-EMC'],['an','Anglais'],['lv2','LV2'],['svt','SVT'],['pc','Physique-Chimie'],['te','Technologie'],['ap','Arts plastiques'],['mu','Musique'],['eps','EPS'],['la','Latin / option']];
const MATN=Object.fromEntries(MAT);
const TRAV=[['all','Tout fait'],['part','En partie'],['none','Rien fait']];
/* Objectifs : [pôle, titre, critère, durée, conseil, règle]
   règle : r = ratio (réussites/occasions ≥ r, au moins m occasions) · c = compte ≥ m · x = compte ≤ m · y = oui/non · wk = nb de jours réussis visés dans la semaine */
const BANK={
 C1:['comp','Redire la consigne',"Avant un exercice, ⟦E⟧ redit la consigne avec ses mots.",2,"Demandez « Qu'est-ce que tu dois faire ? », jamais « Tu as compris ? ».",{t:'r',r:.6,m:5,a:'Consignes',b:'Redites juste'}],
 C2:['comp','Consigne en une étape',"Faire une consigne orale d'une seule étape sans qu'on la répète.",1,"Une phrase, un verbe d'action, puis 5 secondes de silence.",{t:'r',r:.8,m:5,a:'Consignes',b:'Faites sans répétition'}],
 C3:['comp',"Entourer le verbe d'action","Dans une consigne écrite, entourer le verbe (lis, écris, calcule…).",2,"Lisez la consigne avec lui, il pointe les mots, il entoure.",{t:'c',m:3,u:'consignes'}],
 C4:['comp',"Carton « Je n'ai pas compris »","Montrer le carton ou dire la phrase au lieu de rester bloqué.",2,"Félicitez chaque demande d'aide : c'est une réussite.",{t:'c',m:1,u:'demandes'}],
 C5:['comp','Consigne en deux étapes',"Faire une consigne « d'abord… ensuite… » avec la liste visuelle.",3,"Écrivez 1 et 2 sur un post-it, il barre chaque étape.",{t:'r',r:.6,m:3,a:'Consignes en 2 étapes',b:'Réussies'}],
 C6:['comp','Répondre à Qui ? Quoi ?',"Après un texte de 3 lignes lu à voix haute, répondre à des questions qui/quoi.",2,"Questions posées tout de suite après la lecture.",{t:'r',r:.75,m:4,a:'Questions',b:'Bonnes réponses'}],
 R1:['mem','Redire tout de suite',"Répéter une phrase de 6 à 8 mots juste après l'avoir entendue.",1,"Phrases liées au cours en cours.",{t:'r',r:.8,m:5,a:'Phrases',b:'Redites juste'}],
 R2:['mem','Tenir 2 minutes',"Redire une information 2 minutes après l'avoir entendue (minuteur).",2,"Lancez le minuteur devant lui, puis redemandez.",{t:'r',r:.6,m:3,a:'Tests',b:'Réussis'}],
 R3:['mem','Tenir 5 minutes avec une image',"Redire une information 5 minutes après, avec un dessin comme indice.",3,"Faites-lui dessiner l'indice lui-même.",{t:'c',m:3,u:'réussites'}],
 R4:['mem','Lecture flash',"Lire la carte de 10 mots fréquents en moins de 60 secondes.",2,"Même carte toute la semaine ; notez le temps dans la fiche.",{t:'y',q:'Carte lue en moins de 60 s ?'}],
 R5:['mem','Phrase fluide',"Relire 3 fois la même phrase courte ; la 3e lecture sans hacher.",2,"Lisez-la d'abord vous-même, en pointant chaque mot.",{t:'y',q:'3e lecture fluide ?'}],
 R6:['mem','Noter ses devoirs',"Recopier les devoirs dans l'agenda avec 1 aide maximum.",2,"Montrez la ligne au tableau, ne dictez pas.",{t:'y',q:'Devoirs notés avec 1 aide max ?'}],
 R7:['mem','Une idée clé en fin de cours',"Dire 1 idée de la leçon en fin de cours avec une carte mémo.",3,"Carte mémo = 3 mots + 1 dessin, préparée pendant le cours.",{t:'r',r:.6,m:3,a:'Cours',b:'Idée dite'}],
 E1:['emo','Météo intérieure',"Montrer lui-même son niveau sur l'échelle 1 à 5, matin et après-midi.",1,"Gardez l'échelle collée sur l'agenda.",{t:'c',m:2,u:'fois'}],
 E2:['emo','Demander une pause',"Demander une pause avec la carte au lieu de crier ou de partir.",3,"Pause de 3 minutes, toujours au même endroit.",{t:'x',m:0,u:'crises sans demande'}],
 E3:['emo','Cinq respirations',"Faire 5 respirations guidées quand sa météo dépasse 3.",2,"Respirez avec lui en comptant sur les doigts.",{t:'r',r:1,m:1,a:'Moments à plus de 3',b:'Respirations faites'}],
 E4:['emo','Changement annoncé',"Accepter un changement annoncé 5 min avant, sans opposition.",2,"Montrez la case qui change sur l'emploi du temps.",{t:'r',r:1,m:1,a:'Changements',b:'Acceptés'}],
 E5:['emo','Erreur = essai',"Accepter une correction en disant « je réessaie ».",2,"Commencez toujours par ce qui est juste.",{t:'c',m:1,u:'fois',wk:3}],
 A1:['auto','Matériel du cours',"Sortir le bon matériel seul en début de cours avec la checklist.",1,"Checklist en images par matière dans la trousse.",{t:'r',r:.8,m:3,a:'Cours',b:'Matériel seul'}],
 A2:['auto','Démarrer seul',"Commencer le travail moins de 2 minutes après la consigne, sans relance.",2,"Restez à distance et regardez le minuteur, pas lui.",{t:'r',r:.6,m:3,a:'Consignes',b:'Démarré seul'}],
 A3:['auto','5 minutes sans l’AESH',"Rester 5 minutes d'affilée en classe sans l'AESH à côté, calme et au travail.",1,"Allez au fond de la classe, revenez avant qu'il décroche.",{t:'c',m:5,u:'min d’affilée'}],
 A4:['auto','10 minutes sans l’AESH',"Rester 10 minutes d'affilée en classe sans l'AESH à côté.",2,"Prévenez le professeur. Chronométrez.",{t:'c',m:10,u:'min d’affilée'}],
 A5:['auto','Lever le doigt',"Lever le doigt pour participer ou poser une question.",1,"Préparez avec lui une réponse sûre avant la question.",{t:'c',m:1,u:'fois'}],
 A6:['auto','Écouter le professeur directement',"Faire les consignes du professeur sans que l'AESH les répète.",2,"Attendez 10 secondes avant d'intervenir.",{t:'c',m:3,u:'consignes'}],
 A7:['auto','Changer de salle seul',"Aller seul d'une salle à l'autre avec le plan visuel.",2,"Suivez-le de loin les premiers jours.",{t:'r',r:1,m:1,a:'Interclasses',b:'Seul'}],
 G1:['att','10 minutes de concentration',"Rester assis et sur la tâche 10 minutes (minuteur visuel).",2,"Commencez à 5 minutes si 10 est trop long.",{t:'r',r:.75,m:4,a:'Blocs',b:'Tenus'}],
 G2:['att','Saluer le professeur',"Dire bonjour au professeur en arrivant.",1,"Rappel discret avant d'entrer, puis plus rien.",{t:'r',r:.8,m:3,a:'Cours',b:'Salut seul'}],
 G3:['att','Travailler avec un camarade',"Faire une activité de 5 minutes avec un camarade.",2,"Choisissez un camarade calme et bienveillant.",{t:'c',m:1,u:'activité',wk:2}],
 G4:['att','Attendre son tour',"Attendre son tour pour parler sans couper la parole.",2,"Un geste convenu (main levée) suffit comme signal.",{t:'r',r:.75,m:4,a:'Occasions',b:'Attendu'}]};
const VBANK={
 V1:['comp','Une consigne = une étape',"Découper chaque consigne en étapes uniques, écrites ou en pictogrammes.",1,'',{t:'r',r:.9,m:5,a:'Consignes données',b:'Découpées'}],
 V2:['comp','Parler court',"Phrases de 8 mots maximum, attendre 5 secondes avant de répéter.",1,'',{t:'y',q:'Tenu toute la journée ?'}],
 V3:['comp','Faire reformuler',"Remplacer « tu as compris ? » par « qu'est-ce que tu dois faire ? ».",1,'',{t:'r',r:.9,m:5,a:'Consignes',b:'Fait reformuler'}],
 V4:['mem','Lire pour lui, puis avec lui',"Lire la consigne, puis la faire relire en pointant les mots.",1,'',{t:'c',m:3,u:'fois'}],
 V5:['auto',"S'éloigner progressivement","Se mettre hors de sa portée et chronométrer le temps où il tient seul.",1,'',{t:'c',m:1,u:'essai(s)'}],
 V6:['auto','Aide graduée',"Respecter l'ordre attendre → geste → indice oral → montrer → faire avec. Jamais faire à sa place.",1,'',{t:'x',m:0,u:'fois fait à sa place'}],
 V7:['emo','Trois encouragements pour une remarque',"Donner des encouragements précis (« tu as démarré seul »).",1,'',{t:'c',m:6,u:'encouragements'}],
 V8:['emo','Annoncer les changements',"Annoncer chaque changement 5 minutes avant, avec l'emploi du temps visuel.",1,'',{t:'r',r:1,m:1,a:'Changements',b:'Annoncés'}],
 V9:['att','Fiche du jour remplie',"Remplir la fiche du jour avant de quitter le lycée.",1,'',{t:'y',q:'Fiche remplie avant de partir ?'}],
 V10:['att','Minuteur visuel',"Utiliser un minuteur visible pour chaque tâche de 5 à 10 minutes.",1,'',{t:'r',r:.8,m:3,a:'Tâches',b:'Avec minuteur'}],
 V11:['comp','Anticiper avec les professeurs',"Échanger 2 minutes avec un professeur sur le cours suivant.",1,'',{t:'c',m:1,u:'échange',wk:2}],
 V12:['mem','Cartes mémo',"Préparer avec ⟦E⟧ 1 carte mémo (3 mots + 1 dessin) par leçon importante.",1,'',{t:'c',m:1,u:'carte'}]};
const DAYN=['Lun','Mar','Mer','Jeu','Ven'];
const PRES=[['j','Journée complète'],['d','Demi-journée'],['a','Absent'],['f','Pas cours (férié, vacances, sortie)']];
