# Arkenfall

![Cinq héros face à Karnoth, le Titan corrompu](promo/arkenfall-karnoth.jpg)

Action-RPG gothique en voxels, pour Windows 10 et 11 (64 bits).

**[Le site du jeu](https://exceliapgi.github.io/LE-NEF-ENGLOUTI/)** : la cinématique, l'île à explorer, les vocations, les géants et le téléchargement.
**[Télécharger l'installateur](https://github.com/EXCELIAPGI/LE-NEF-ENGLOUTI/raw/main/Arkenfall-Installation.exe)** : une fois installé, le jeu se met à jour tout seul à chaque ouverture.
**[La cinématique](https://github.com/EXCELIAPGI/LE-NEF-ENGLOUTI/raw/main/promo/arkenfall-bande-annonce.mp4)** : un chevalier, sa poule de combat et un titan de mauvaise humeur. Une minute, mise en scène avec les personnages et les décors du jeu.

## Ce qu'on y trouve

- « La Chute d'Arken » : le roi des géants, cloué au sol sous la ville, qui recommence à respirer. 78 quêtes en huit actes, cinq ou six au moins avant chaque gardien, et 75 quêtes annexes
- Cinq vocations, soixante niveaux
- Les zones de quête peintes sur la carte et la mini-carte, un vrai dessin pour chaque lieu (coffre, borne, marchand, donjon), « ! » pour chaque quête et une grosse étoile jaune pour la campagne, une flèche qui suit la quête choisie
- Une capitale, douze régions avec chacune son bourg, sept donjons, des failles sans fin
- Huit gardiens géants à cinq niveaux de difficulté, 26 créatures, un bestiaire à remplir
- 193 armes, 15 boucliers, 98 tenues, 84 montures, des ailes à partir du niveau 30 : le codex dit comment tout obtenir
- Des cinématiques à la découverte des régions, au réveil et à la chute des gardiens
- Quarante musiques composées pour le jeu
- Tous les raccourcis se changent, au clavier comme à la souris

## Jouer à plusieurs

**En ligne**, depuis la version 0.34 : un même monde pour tout le monde, vingt joueurs à la fois. Touche O, puis « Entrer ». Un code d'ami permet de s'ajouter, de s'inviter et de se rejoindre d'un clic. Il faut avoir installé le jeu avec l'installateur de la 0.34 ou plus récent ; le relancer par-dessus garde les personnages. Les autres joueurs voient votre personnage, son nom et ce que vous écrivez.

**Sur le même réseau**, sans internet :

Depuis la version 0.17, jusqu'à quatre joueurs sur le même réseau (même box, en Wi-Fi ou par câble), chacun sur son PC avec son personnage.

1. Chaque joueur installe le jeu avec l'installateur ci-dessus. Si vous l'aviez déjà avant la 0.17, réinstallez par-dessus : les personnages sont gardés.
2. L'un ouvre la partie : touche O en jeu, puis « Ouvrir ». Windows demande alors si Arkenfall peut utiliser le réseau privé : sans cet accord, les autres ne trouvent pas la partie.
3. Les autres choisissent « Jouer à plusieurs » sous leur personnage, ou la touche O en jeu : la partie apparaît, il reste à la rejoindre.

Le jeu s'est appelé La Nef Engloutie jusqu'à la version 0.14. L'installateur d'Arkenfall remplace l'ancienne version et reprend ses personnages.

L'installateur n'a pas encore de signature d'éditeur : Windows prévient donc au premier lancement, comme devant tout programme peu connu et non signé.
Si Windows nomme une menace au lieu d'afficher ce message, n'ouvrez pas le fichier et laissez-le en quarantaine.

## Vérifier l'installateur

L'empreinte SHA-256 du fichier est affichée sur le site, à la rubrique « Installer le jeu ». Pour lire celle de votre téléchargement :

```powershell
Get-FileHash .\Arkenfall-Installation.exe
```

Si les deux diffèrent, supprimez le fichier et téléchargez-le à nouveau.

## Dans ce dépôt

- `Arkenfall-Installation.exe` : l'installateur ; `La-Nef-Engloutie-Installation.exe` est le même fichier, pour les liens déjà partagés
- `docs/` : le site, servi par GitHub Pages (Settings, Pages, branche `main`, dossier `/docs`)
- `Arkenfall-site.zip` : le même site, à déposer chez un autre hébergeur
- `promo/` : cinématique, affiches en 4K, bannière et logos ; `Arkenfall-promo.zip` contient toutes les images
- `version.json` : la version en ligne, ses nouveautés et l'empreinte de chaque fichier
- `f/` : les fichiers du jeu, rangés par empreinte
- `licences/` : les licences des polices

Ne pas renommer ce dépôt ni ses fichiers : les lanceurs déjà installés ne les trouveraient plus.
