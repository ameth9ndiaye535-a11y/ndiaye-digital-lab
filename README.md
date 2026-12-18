# NDIAYE DIGITAL LAB

Tableau de bord web indépendant pour présenter et coordonner trois agents IA : PRINCE, MBAYE et BAMBA.

## Aperçu
- `index.html` : interface
- `style.css` : thème bleu nuit, cyan électrique et argent
- `app.js` : interactions locales de démonstration
- `agents/` : rôles et consignes de sécurité des agents

## Publication GitHub Pages
Site : https://ameth9ndiaye535-a11y.github.io/ndiaye-digital-lab/

## État réel
Cette version est une interface interactive côté navigateur. Les agents n'y sont pas encore connectés directement : les missions ajoutées depuis le tableau de bord restent dans la session du navigateur. Les chiffres et exemples affichés ne sont pas des statistiques de production.

Les agents PRINCE, MBAYE et BAMBA sont configurés séparément dans n8n en brouillon. Le tableau de bord statique ne déclenche pas automatiquement leurs exécutions.

## Organisation des agents
1. **PRINCE — Recherche & veille :** recherche sur Internet des services, outils, API, fournisseurs et opportunités. Il rapporte les sources exactes, les prix, les limites et les risques.
2. **MBAYE — Direction des opérations :** analyse les demandes et les résultats de PRINCE, établit les priorités, rédige les cahiers des charges, coordonne BAMBA et présente les décisions au directeur.
3. **BAMBA — Production & contrôle qualité :** examine les cahiers des charges, vérifie les livrables et les preuves, prépare les plans de test, détecte les anomalies et rédige les rapports qualité ainsi que les fiches de correction. BAMBA n'est pas le développeur principal.

## Circuit de travail
**PRINCE → MBAYE → BAMBA (contrôle qualité) → MBAYE (synthèse) → directeur.**

## Autorisations et sécurité
- Le directeur conserve la décision finale.
- Aucune dépense, souscription, prise de contact externe, publication en production, suppression ou modification de secrets sans accord explicite.
- Une autorisation de poursuivre le projet ne vaut pas autorisation d'engager des frais ou de publier.
- Ne jamais placer de clé API, mot de passe ou jeton dans les fichiers du site. Les secrets restent dans les identifiants sécurisés de n8n.
