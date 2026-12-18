# NDIAYE DIGITAL LAB

Tableau de bord du projet NDIAYE DIGITAL LAB.

## Liens
- Dashboard : https://ameth9ndiaye535-a11y.github.io/ndiaye-digital-lab/
- PRINCE : https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/4zpQ2Z7EJCTekRyM
- MBAYE : https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/OgBGTzu42tM4Vg6z
- BAMBA : https://ndiayep.app.n8n.cloud/projects/VG9J75CC8pwztsCP/agents/tNMeQ2v6lMBzuvLJ

## Agents — état vérifié
Les trois agents PRINCE, MBAYE et BAMBA sont publiés dans n8n. Chacun possède une intégration API protégée par une authentification d'en-tête configurée avec un identifiant n8n sécurisé. Les agents restent soumis aux quotas de leur modèle gratuit.

1. **PRINCE — Recherche & veille :** recherche des services, outils, API, fournisseurs et opportunités, avec sources et limites vérifiables.
2. **MBAYE — Direction des opérations :** analyse les demandes, établit les cahiers des charges et coordonne les agents.
3. **BAMBA — Production & contrôle qualité :** vérifie les cahiers des charges, les livrables et les preuves, prépare les tests et rédige les rapports qualité. BAMBA n'est pas le développeur principal.

Circuit : **PRINCE → MBAYE → BAMBA → MBAYE → directeur.**

## Base de données
Un projet Supabase séparé et vierge a reçu les tables `missions` et `agent_activity`, avec Row Level Security et des règles par utilisateur authentifié. Aucune donnée du projet Supabase NDIAYE AI n'a été modifiée.

## Limite actuelle — transparence
Le dashboard GitHub Pages est encore statique. Les boutons ouvrent les fiches des agents dans n8n, mais le formulaire de mission ne déclenche pas encore les agents et ses saisies ne sont pas conservées sur le serveur.

La connexion de production exige un petit backend sécurisé qui conserve le secret d'authentification n8n côté serveur et vérifie la session de l'utilisateur avant d'appeler l'API des agents. Ne jamais placer un secret n8n dans `index.html`, `app.js` ou tout autre fichier public. Aucun backend n'a été déployé à ce stade, car le secret n8n ne peut pas être récupéré depuis les métadonnées des identifiants et ne doit pas être exposé.

## Budget et sécurité
- Aucune option payante n'a été activée.
- Aucune clé ou valeur secrète n'est stockée dans le dépôt GitHub.
- Aucune suppression de fichier ni de donnée existante.
- Les actions sensibles restent soumises à l'approbation du directeur.
