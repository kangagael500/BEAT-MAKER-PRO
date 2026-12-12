# Beat Maker Pro : finalisation Phase 2

## Analyse des archives (7 fournies)
- 2 banques différentes : Upright Piano KW « small » et « small bright » (piano droit Kawai, CC0, FreePats), chacune en 3 formats (SF2, SFZ+WAV, SFZ+FLAC).
- 1 banque SF2 plus grosse (version 2022, 58 Mo), non intégrée.
- Extraites et vérifiées : les 2 archives SFZ+FLAC. Les autres ont seulement été listées (contenu et tailles).
- Pas de couches de vélocité : une seule couche par note. 26 échantillons par banque couvrant les touches 21 à 108. 12 échantillons ont une boucle de sustain.

## Intégré réellement
- Pack des FLAC en bank-upright.bin / bank-bright.bin + index .json (4 fichiers seulement à envoyer sur GitHub). Chaque tranche a été décodée avec ffmpeg sans erreur, et les points de boucle sont dans la durée.
- Moteur : chargement avec progression, décodage, transposition depuis l'échantillon de la zone, boucle de sustain, relâchement de 0,6 s (valeur du SFZ), 24 voix maximum, 2 banques en mémoire au maximum (environ 19 Mo décodés chacune).
- Correctif demandé : pendant le chargement, le clavier et le séquenceur restent muets avec un indicateur (barre + « n/26 ») au lieu de jouer un son synthétisé. Si la banque est absente, elle est signalée « absente ».
- Instruments : Upright Piano, Upright Bright (2 enregistrements réels), Upright Doux et Upright Sombre (même enregistrement que Upright Piano, avec filtre passe-bas : ce sont des variantes, pas des pianos différents), Ma banque (import utilisateur).
- Non installés et affichés comme tels : Grand Piano de concert, Rhodes, Wurlitzer, batteries, basses et guitares réelles.
- Hors connexion : le service worker v4 met les 4 fichiers de banque en cache à l'installation.

## Refonte visuelle
Palette noir bleuté, violet, bleu, cyan (3 teintes pour les pistes). Écran de démarrage animé (logo, égaliseur, créateur configurable, sans son). Menu : NEW PROJECT, MY PROJECTS, STUDIO, INSTRUMENTS, SOUND LIBRARY, SOUND PACKS, SETTINGS, ABOUT, chacun ouvre une vraie page. Bibliothèque (écoute, état, licence), packs (état, hors connexion, chargement, import), réglages (créateur, animations réduites), à propos. Animations légères (transformations et opacité seulement). Touche de piano qui s'illumine.

## Conservé
7 styles, 14 presets, séquenceur A/B, swing, accords, mélodie, voix, export WAV, sauvegarde des beats (format inchangé, anciens projets compatibles), PWA. Rumba, Ndombolo, Amapiano, Afro, Lo-fi non réintroduits.

## Tests
- Exécutés (simulation Node avec les vrais fichiers de banque) : 19 vérifications OK, dont silence pendant le chargement, 26 échantillons par banque, 88 touches couvertes, transposition, boucle, filtres des variantes, 24 voix, banque absente, pages, 14 presets, lecture/arrêt.
- Exécutés avec ffmpeg : validité des 52 échantillons FLAC.
- Non faits (téléphone nécessaire) : rendu sonore réel, qualité des boucles, latence, décodage FLAC sur iPhone, hors connexion réel, affichage sur ton écran, fluidité des animations, import de fichiers.

## Problèmes connus
- Une seule couche de vélocité : la force change le volume, pas le timbre.
- Les styles piano des presets utilisent le piano réel une fois chargé ; les autres sons restent synthétisés.
- Les banques importées avec l'ancienne version (avant cette mise à jour) ne sont plus utilisées.
- SF2 non lu ; banque 2022 non intégrée.

## Mise à jour sur GitHub
Envoyer à la racine du dépôt, en remplaçant les anciens : index.html, sw.js, manifest.webmanifest. Ajouter : bank-upright.bin, bank-upright.json, bank-bright.bin, bank-bright.json. (LICENSES.md et le dossier licenses sont facultatifs.)
