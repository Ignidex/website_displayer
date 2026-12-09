# Noël en famille

Le site du repas est accessible sur `/` et le site des cadeaux sur `/cadeaux`. Le dossier `frontend/` contient les deux pages. Le service Node.js dans `backend/` les sert et enregistre les inscriptions et le tirage dans une base PostgreSQL commune.

Il suffit de choisir son prénom pour modifier une inscription. Toute personne ayant le lien peut voir les inscriptions et le tirage. Le premier clic sur **Lancer le tirage** enregistre un résultat partagé. Les 265 combinaisons sont consultables à part.

## Déployer sur Render

1. Envoyer les fichiers du projet vers le dépôt Git connecté à Render.
2. Dans le tableau de bord Render, choisir **New → Blueprint**, sélectionner ce dépôt et appliquer le fichier `render.yaml` à sa racine.
3. Ouvrir l’URL du Web Service créé. Le Blueprint relie automatiquement le service à PostgreSQL et le serveur crée les tables au démarrage.

Le Blueprint sélectionne les offres gratuites. La base Render PostgreSQL gratuite expire après 30 jours. Pour garder les données au-delà, choisir une offre PostgreSQL payante avant l’expiration. [Documentation des Blueprints](https://render.com/docs/infrastructure-as-code) · [Limites des offres gratuites](https://render.com/docs/free)

## Démarrer en local

Avec Node.js 24 et une base PostgreSQL disponible, créer `backend/.env` et y définir `DATABASE_URL` avec l’URL de connexion. Depuis la racine du projet, exécuter les commandes suivantes puis ouvrir `http://localhost:3000`.

```sh
npm ci --prefix backend
npm start --prefix backend
```

Les anciennes inscriptions du mode local se trouvent dans le navigateur où elles ont été saisies. Elles doivent être ressaisies pour apparaître dans la base commune.
