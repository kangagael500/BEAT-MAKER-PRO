# Beat Maker Pro : Drum Pads, Instrument Pads, banques Big Rusty et FSBS

## 1. Audit des ressources reçues
| Banque | Reçue ? | Constat |
|---|---|---|
| A. Clipabay Free Drum Kit | oui (reçue ensuite) | 67 WAV conformes : kicks 10, 808 12 (une par note, F1 à E2), snares 10, claps 6, hats 13 (8 fermés, 5 ouverts), cymbales 4, percussions 12 (toms, congas, shaker, etc.). 24 bits 44,1 kHz. Licence CC0 ; titulaire à confirmer (LICENSE.txt cite « Black Ribbon Studios », le README « Clipabay »). README annonce 13 percussions, il y en a 12. |
| B. Big Rusty | oui | 63 WAV : kicks 6, snares/rimshots 12, hats 12, toms 12, cymbales 21. 21 sons × 3 intensités (soft, medium, hard). Stéréo 24 bits 48 kHz. Licence CC0 (Karoryfer, converti par Audizer). |
| C. Guitare FSBS jazz | oui | L'archive contient les 13 WAV référencés par le SFZ, aucun manquant (le message parlait de 8). SFZ analysé : zones (lokey, hikey, keycenter), boucles (7 échantillons en loop_continuous, 6 sans boucle), relâchement 1,1 s. |

## 2. Intégré
- 808 jouables comme basse : instrument « 808 Clipabay (basse) » dans les Instrument Pads du Studio. Les 12 808 accordés (F1 à E2, notes MIDI 29 à 40) sont transposés pour couvrir les 8 pads dans la tonalité choisie ; le décalage d'octave est calculé pour que la première note tombe entre MIDI 24 et 35. Les notes de la mélodie écrite rejouent le même son à la même hauteur. Aucun fichier de son ajouté : l'index bank-clipabay-bass808.json réutilise bank-clipabay-bass808.bin.
- Clipabay : 67 WAV convertis en FLAC sans perte (signal identique, vérifié 67/67), regroupés en 4 fichiers .bin (kicks/snares/claps, hats, 808, percussions/cymbales) + index. 2 nouvelles configurations de pads (« Clipabay Trap », « Clipabay Boom bap »), catégories Kicks, 808, Snares, Claps, Hi-hats, Percussions, Toms, Cymbales dans l'éditeur. Noms originaux conservés. Anciennes configurations de pads enregistrées sur le téléphone conservées. Chargement à la demande par famille (jusqu'à 10 Mo pour tout Clipabay).
- Conversion sans perte en FLAC (signal identique à l'original, vérifié sur les 76 fichiers), regroupée en fichiers .bin + index .json pour limiter le nombre de fichiers à envoyer.
- Drum Pads dans STUDIO : 16 pads 4×4, multi-touch, force selon la hauteur du doigt sur le pad (choix de la couche soft / medium / hard), volume des pads, 3 configurations (Kit complet, Hip-hop, Toms et cymbales), édition du son de chaque pad (mode « Éditer les pads »), configuration retenue sur le téléphone.
- Enregistrement : « REC pads » pendant la lecture. Chaque frappe est calée sur le pas de 16e le plus proche, rejouée par le séquenceur, éditable (cases à cocher par pad), gardée dans les projets avec la configuration des pads et l'instrument.
- Option « Batterie réelle dans le séquenceur » (kick, snare, hi-hat Big Rusty, couche medium), désactivée par défaut pour garder le son de chaque style.
- Instrument Pads dans STUDIO : puces d'instrument + 8 pads mélodiques qui jouent l'instrument choisi avec de vrais échantillons (piano ou guitare FSBS), tenue de note, boucles et relâchement du SFZ. Le piano du séquenceur utilise aussi l'instrument choisi.
- Guitare FSBS : bank-guitar, avec détection des fichiers manquants (affiche « INCOMPLÈTE n/13 », ne prétend jamais la banque complète). Registre d'instruments prêt pour trompettes, flûtes, saxophones, synthés, cordes (affichés « non installé »).
- Mémoire et réseau : sons chargés à la demande par famille, 2 fichiers bruts en mémoire au maximum, budget de 64 Mo de batterie décodée avec libération des sons hors configuration, pas de chargement de toutes les banques à la fois. Fichiers mis en cache pour l'usage hors connexion après le premier chargement.

## 3. Fichiers réellement utilisés
Les 63 fichiers Big Rusty (liste complète et correspondance pad → fichier : champ « src » de bank-rusty.json) et les 13 WAV de la guitare (champ « src » de bank-guitar.json).

## 4. Fichiers manquants
- Clipabay : 0 fichier manquant (67 sur 67). Seule la catégorie « Effets » n'a aucune banque : elle apparaît « aucune banque fournie » dans l'éditeur de pads. Le Reverse Cymbal est rangé dans Cymbales (son dossier d'origine).
- Guitare : 0 fichier manquant dans l'archive reçue.

## 5. Tests exécutés (50 vérifications OK, 0 échec)
Simulation Node avec un faux moteur audio mais les vrais fichiers de banque :
- 144 combinaisons (3 kits × 16 pads × 3 intensités) : chaque pad joue exactement le bon fichier.
- 8 pads simultanés via le gestionnaire tactile : 8 sons ensemble.
- Séquenceur avec batterie réelle : sans oscillateur ; repli synthétique seulement si la banque est absente.
- Enregistrement : calage sur le pas le plus proche, relecture au bon pas.
- Projet : sauvegarde et rechargement des frappes, pads, instrument ; ancien projet sans pads encore chargeable ; le pad joue le bon son après rechargement.
- Guitare : 13/13 présents ; simulation de 5 fichiers retirés détectée et affichée ; 8 Instrument Pads dans une hauteur correcte.
- Libération mémoire, banque de batterie absente, 14 presets, piano Upright, pages.
- Un bug réel (démarrage bloqué par l'ordre d'initialisation) a été trouvé par ces tests et corrigé.

## 6. NON testé (téléphone nécessaire)
Le son réel, la latence, la mise en page des pads sur ton écran, le multi-touch matériel, le décodage FLAC 24 bits sur iPhone, la mémoire réelle d'un Android modeste, l'installation hors connexion.

## 7. Problèmes et limites restants
- Premier chargement lourd : le Kit complet utilise des sons de toutes les familles, soit environ 37 Mo à télécharger (une seule fois, puis en cache). Les toms et cymbales arrivent en dernier ; les pads grisés sont en chargement. Une version allégée (par exemple 16 bits ou queues de cymbales raccourcies) changerait les sons d'origine : non fait sans ton accord.
- Pas de piano roll ni d'arrangement dans l'appli (phases suivantes) : les frappes sont stockées (pas, son, force) prêtes à y être affichées, mais elles ne s'y affichent pas encore.
- Pas de volume par pad (volume global seulement), pas d'étouffement hi-hat ouvert / fermé.
- Clipabay : un seul niveau d'intensité par son (la force change le volume, pas le timbre). Les 808 jouables comme basse : les pads les plus aigus transposent jusqu'à +12 demi-tons (808 plus courte et plus fine). La piste « Basse » du séquenceur reste synthétisée.
- Toms Clipabay : classés dans Percussions (dossier d'origine).

## 8. Mise à jour sur GitHub
À la racine du dépôt, remplacer index.html, sw.js, manifest.webmanifest. Ajouter les banques manquantes (NOUVEAU pour l'instrument 808 : bank-clipabay-bass808.json, petit fichier) : bank-rusty.json, bank-rusty-core.bin, bank-rusty-hats.bin, bank-rusty-toms.bin, bank-rusty-cym1.bin (14,5 Mo), bank-rusty-cym2.bin, bank-guitar.json, bank-guitar.bin, et NOUVEAU : bank-clipabay.json, bank-clipabay-drums.bin (3,6 Mo), bank-clipabay-hats.bin, bank-clipabay-bass808.bin, bank-clipabay-perc.bin. Chaque fichier fait moins de 25 Mo.
