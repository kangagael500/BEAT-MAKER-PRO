# Beat Maker Pro : Phase 2

## Résultat en une phrase
Le moteur d'échantillons est réel et testé en simulation, mais AUCUNE banque de piano n'est intégrée : je n'ai pas d'accès réseau et je n'ai pas pu télécharger de fichier. Les 6 pianos jouent donc un son de secours synthétisé, indiqué « synthèse » dans l'appli.

## Tentative de téléchargement
Test réel : freepats.zenvoid.org et sfzinstruments.github.io → « Could not resolve host ». Licences non vérifiées, rien téléchargé.

## Ajouté
- Moteur d'échantillons : chargement par instrument, décodage, cache (2 banques en mémoire au maximum), choix de l'échantillon le plus proche, transposition, couches de vélocité, polyphonie limitée à 24 voix, relâchement progressif, secours synthétisé.
- Formats : tout ce que le navigateur décode (WAV, OGG, FLAC, MP3 selon l'appareil). SF2 et SFZ ne sont PAS lus : il faut convertir les banques en fichiers audio + manifest.json (voir samples/README.md).
- Interface : 6 boutons (Grand, Soft, Bright, Dark, Rhodes, Wurlitzer) avec état, clavier tactile d'une octave et demie, polyphonique, vélocité selon la hauteur du doigt sur la touche, boutons d'octave.
- Import de banque depuis le téléphone (IndexedDB, hors connexion), suppression, validation des fichiers (nom avec note, lisible, 15 Mo maximum).
- Le piano du séquenceur (Trap, Drill, Afro-house, Punk) et le Rhodes (Rap / Hip-hop) utilisent la banque chargée quand elle existe.
- Service worker v3 : ne met plus en cache les erreurs.
- Phase 1 conservée : 7 styles, 14 presets, séquenceur, A/B, swing, accords, voix, export WAV, sauvegarde, PWA.

## Instruments
| Instrument | État |
|---|---|
| Grand, Soft, Bright, Dark, Rhodes, Wurlitzer | Moteur prêt. Son réel : NON (banque manquante). Secours synthétisé. |
| Batteries, basses, guitares | Non intégrés (synthèse de la Phase 1). L'architecture « une banque par identifiant » peut les accueillir ; non codé. |

## Tests
- Réellement exécutés (simulation Node, sans vrai son) : syntaxe ; lecture des noms de notes ; choix de l'échantillon et de la couche ; transposition (+4 demi-tons) ; limite de 24 voix ; relâchement ; secours des 6 instruments ; 14 presets de la Phase 1.
- Non faits, nécessitent un téléphone : rendu sonore, comparaison des 6 pianos (impossible sans banques), latence, craquements, IndexedDB, import de fichiers, clavier multi-doigts, hors connexion, interruptions audio.

## Taille des banques
0 Mo.

## Reste à faire
1. Obtenir des banques sous licence compatible et vérifier chaque licence (voir LICENSES.md).
2. Convertir SF2/SFZ en audio + manifest.json.
3. Choisir : banque dans le dépôt (lourd) ou packs téléchargeables.
4. Tester sur Android et iPhone.
5. Sustain, pédale et boucle de fin de note : non codés.
