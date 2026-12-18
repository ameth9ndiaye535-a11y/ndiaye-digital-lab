# NDIAYE DIGITAL LAB

Tableau de bord web indépendant pour coordonner trois agents IA : PRINCE, MBAYE et BAMBA.

## Aperçu
- `index.html` : interface
- `style.css` : thème bleu nuit, cyan électrique et argent
- `app.js` : interactions locales de démonstration
- `agents/` : rôles et consignes de sécurité des agents

## Publication GitHub Pages
Dans le dépôt, ouvrir **Settings → Pages**, choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis enregistrer.
Le site visé : https://ameth9ndiaye535-a11y.github.io/ndiaye-digital-lab/

## État réel
Cette version est une interface interactive côté navigateur. Les agents ne sont pas encore connectés à des modèles IA, à la recherche Internet ni à n8n. Les chiffres affichés sont des exemples.

## Architecture cible
1. PRINCE collecte des pistes et conserve URL, date, source, conditions et risques.
2. MBAYE vérifie, classe et transforme les pistes en missions structurées.
3. BAMBA développe, teste et prépare les livrables.
4. Toute dépense, prise de contact externe, publication en production ou action destructive attend l'approbation du directeur.

Ne placez jamais de clé API, mot de passe ou jeton dans les fichiers du site. Les secrets doivent rester dans les identifiants sécurisés de n8n.