# Tableau de Classe

Un tableau de classe hors ligne : créez vos cours (plusieurs écrans par cours) avec des outils
(texte, minuteur, chronomètre, horloge, tirage au sort, groupes, consignes, feu tricolore, dés,
sondage, liste de tâches, image, dessin, décibelmètre), présentez-les en plein écran
et sauvegardez-les dans votre cloud.

## Fichiers
- `index.html` : l'application complète (aucune connexion Internet nécessaire)
- `lib/` : outils du direct (PeerJS) et du QR code, à garder à côté de `index.html`
- `sw.js`, `manifest.webmanifest`, `icon.svg` : permettent l'installation sur l'écran d'accueil et l'usage hors ligne quand le site est hébergé

## L'utiliser
- **Sur ordinateur** : double-cliquez sur `index.html`. Tout fonctionne, sauf parfois le micro (décibelmètre), qui demande une adresse en https.
- **Sur téléphone et tablette** : le plus simple est d'héberger le dossier gratuitement (par exemple en glissant le dossier sur https://app.netlify.com/drop ou via GitHub Pages).
  Ouvrez l'adresse une fois, puis « Ajouter à l'écran d'accueil » : le site marche ensuite **hors ligne**.

## Sauvegarde dans le cloud
Les cours sont enregistrés automatiquement sur l'appareil. Pour les retrouver sur un autre appareil :
1. Sur l'accueil, cliquez sur **Enregistrer une copie** (sur téléphone : **Partager vers le cloud**, puis choisissez Google Drive, iCloud…).
2. Sur l'autre appareil, cliquez sur **Ouvrir un fichier** et choisissez ce fichier dans votre cloud.
   Les cours sont fusionnés : la version la plus récente de chaque cours est gardée.
3. **Sur ordinateur (Chrome ou Edge)** : **Lier un fichier du cloud** dans votre dossier Google Drive / OneDrive / iCloud synchronisé :
   chaque modification y est écrite automatiquement.

## Bibliothèque (réutiliser vos outils)
Touchez **☆** sur un outil (une liste de classe, un minuteur réglé, un sondage…) ou sur un écran
(touchez l'onglet de l'écran actif → « ☆ Bibliothèque »). Il est rangé dans votre bibliothèque et peut être
inséré dans n'importe quel cours via le bouton **Bibliothèque** du bas. La bibliothèque est incluse dans la sauvegarde cloud.

## Direct : piloter le tableau depuis un autre appareil
1. Sur l'appareil branché au tableau (ordinateur, TBI), ouvrez le cours puis touchez **📡 Direct** → **Démarrer le direct**.
   Un code à 6 chiffres (et un QR code si le site est en ligne) s'affiche.
2. Sur votre téléphone ou tablette, touchez **📱 Rejoindre un tableau** et tapez le code (ou scannez le QR code).
3. Tout ce que vous faites d'un côté apparaît aussitôt de l'autre : lancer le minuteur, tirer un nom, changer d'écran,
   ajouter ou déplacer un outil, écrire… Plusieurs appareils peuvent se connecter au même tableau.
4. **Sur téléphone, la télécommande s'ouvre automatiquement** : de gros boutons pour chaque outil de l'écran affiché
   (minuteur, tirage au sort, groupes, consignes, feu, dés, sondage, liste, texte, seuil du décibelmètre) et des flèches
   ◀ ▶ pour changer d'écran au tableau. « Vue complète » affiche le tableau entier ; sur ordinateur ou tablette,
   la télécommande s'ouvre depuis le bouton 📡.
5. **Arrêter le direct** ou revenir à l'accueil coupe la liaison. Le cours reste enregistré sur les deux appareils.

Le direct a besoin d'Internet sur les deux appareils (le service gratuit PeerJS met les appareils en relation,
puis les données passent directement de l'un à l'autre). Le reste du site fonctionne toujours hors ligne.

## Décibelmètre
Touchez **Activer le micro** : la valeur en dB s'affiche avec une jauge verte, orange ou rouge, un graphique des
30 dernières secondes, le pic, la moyenne et le temps passé au-dessus du seuil. Réglez le seuil avec − / +,
activez **🔔 Alerte** pour un bip si le seuil est dépassé plus de 2 secondes. Les valeurs sont approximatives
(elles dépendent du micro) : **⚙** permet de les caler sur un vrai sonomètre ou une application de mesure.
Le micro doit être autorisé, et sur téléphone ou tablette le site doit être ouvert en https.
