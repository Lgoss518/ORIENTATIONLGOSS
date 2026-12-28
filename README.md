# Orientation LGOSS — Inscription post-bac

Formulaire d'inscription statique, responsive et bilingue (arabe / français).

## Démarrage local
Depuis ce dossier, lancer :

```sh
python -m http.server 8080
```

Ouvrir http://localhost:8080. Aucun package ni serveur applicatif requis.

## Déploiement
Le site peut être publié sur un hébergement statique ou via GitHub Pages, à partir de la racine du dépôt. Le formulaire prépare un message WhatsApp et l'utilisateur confirme son envoi dans WhatsApp. Aucun dossier de données d'inscription n'est stocké dans le projet.

Les fichiers de l'interface sont dans `index.html`, `styles.css`, `script.js` et `assets/`.
