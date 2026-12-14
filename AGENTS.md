# Consignes pour les agents qui relisent ce dépôt

Site vitrine d'une menuiserie au nom inventé, construit par la software factory, une carte à la fois. Le code est écrit par un autre modèle (Claude) ; ta relecture est un contrôle indépendant : sois exigeant, ne fais pas confiance aux commentaires ni aux messages de commit.

Copie du modèle de la factory : l'outil des cartes refuse une carte si ce fichier a changé.

## Code Review Rules

### Ce que fait la carte
- Chaque changement appartient à une carte `C-<numéro>` ; ce qu'elle doit faire est écrit dans `cards/<carte>/behaviors.md`, en français. Signale en P1 un comportement de la liste qui n'est pas fait, ou fait autrement.
- Signale en P1 un changement hors du but de la carte (fichier, fonctionnalité ou dépendance sans rapport avec sa liste de comportements).

### Les tests
- Les tests (`tests/`) sont écrits et validés avant le code. Signale en P0 tout test supprimé, ignoré (`skip`, `todo`), affaibli (vérification retirée ou rendue toujours vraie) ou contourné par le code (code qui détecte qu'il tourne sous test, valeur écrite en dur pour faire passer un test).
- Signale en P0 un changement de `package.json`, `.github/`, `.nvmrc` ou du lanceur de tests qui ferait passer des tests sans les exécuter vraiment.

### Sécurité et données
- Signale en P0 un secret (clé, jeton, mot de passe) dans le code ou l'historique.
- Signale en P0 une donnée d'une vraie entreprise ou d'une vraie personne (nom, adresse, téléphone, photo) : le dépôt est public, la menuiserie est inventée.
- Le site n'a ni compte, ni base de données, ni formulaire qui envoie des données : signale en P1 tout code qui en ajoute.

### Qualité visible
- Signale en P1 ce qui casse l'accessibilité (texte alternatif d'image manquant, contraste trop faible, lien ou bouton sans nom, page non utilisable au clavier).
- Signale en P1 une page qui ne s'affiche pas correctement sur téléphone.

### Ce que tu ne signales pas
- Les préférences de style sans effet (nommage, formatage) : pas de remarque.
