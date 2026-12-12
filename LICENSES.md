# Licences et crédits

## Banques de sons intégrées (toutes CC0 1.0 : domaine public, redistribution autorisée)

| Banque | Créateurs / source | Fichiers dans l'appli | Taille | Format d'origine → format dans l'appli |
|---|---|---|---|---|
| Upright Piano KW (small) | Gonzalo et Roberto, FreePats (readme fourni) | bank-upright.bin/.json | 2,3 Mo | FLAC mono, inchangé |
| Upright Piano KW (small, bright) | idem | bank-bright.bin/.json | 2,5 Mo | FLAC mono, inchangé |
| Big Rusty Drums, version Audizer Free Drum Kit | Karoryfer Samples (kit original), mis en one-shots par Intuzu LLC pour Audizer. Source indiquée : https://shop.karoryfer.com/pages/free-big-rusty-drums | bank-rusty.json + bank-rusty-{core,hats,toms,cym1,cym2}.bin | 37,0 Mo | 63 WAV stéréo 24 bits 48 kHz → FLAC sans perte (vérifié) |
| EGuitar FSBS jazz (bridge, small), version 2026-08-07 | FreePats, guitare Fender échantillonnée en direct puis traitée « jazz » (readme fourni) | bank-guitar.bin/.json | 2,1 Mo | 13 WAV mono 44,1 kHz → FLAC sans perte (vérifié) |
| Clipabay Free Drum Kit | Clipabay (readme) ; la licence fournie cite « Black Ribbon Studios » comme titulaire : à confirmer | bank-clipabay.json + bank-clipabay-{drums,hats,bass808,perc}.bin | 10,0 Mo | 67 WAV (46 mono, 21 stéréo, 24 bits 44,1 kHz) → FLAC sans perte (vérifié) |

Licence : le texte CC0 et les readme d'origine sont dans le dossier licenses/. Aucune attribution n'est obligatoire ; les créateurs sont crédités quand même dans l'appli et ici.
Vérification : je me suis appuyé sur les fichiers LICENSE.txt et README.txt fournis dans les archives. Je n'ai pas pu consulter les sites officiels (pas d'accès Internet).
Conversion WAV → FLAC : pour chacun des 143 fichiers (76 + 67 Clipabay), le signal audio décodé est identique à l'original (somme de contrôle MD5 comparée).

## Instrument 808
L'instrument « 808 Clipabay (basse) » réutilise les 12 fichiers 808 de Clipabay déjà présents dans bank-clipabay-bass808.bin. Seul l'index bank-clipabay-bass808.json a été ajouté (aucun nouveau son, même licence CC0).

## Points à vérifier
- Clipabay : le fichier LICENSE.txt est une dédicace CC0 1.0 au nom de « Black Ribbon Studios » et le README parle de « Clipabay ». Je n'ai pas pu vérifier que c'est la même entité (pas d'accès Internet). La licence CC0 s'applique dans les deux cas, mais le titulaire des droits est à confirmer auprès de la source.
- Clipabay : le README annonce 13 sons de percussion, l'archive en contient 12.

## Archives antérieures non intégrées
- Upright Piano KW SF2 (2022, 58 Mo) et versions SF2 / WAV : doublons ou format non lu.

## Sons synthétisés et échantillons importés
Les sons des styles (hors pianos et pads) sont synthétisés par l'appli. Les échantillons importés par l'utilisateur restent sur son téléphone, sous sa responsabilité.
