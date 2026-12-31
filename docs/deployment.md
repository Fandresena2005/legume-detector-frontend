# Déploiement

Le dépôt ne contient aucun fichier de configuration de déploiement. L'historique Git mentionne Render pour la version de Python.

## Backend

| Réglage | Valeur |
|---|---|
| Dossier racine | `backend-api` |
| Commande de build | `pip install -r requirements.txt` |
| Commande de démarrage | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| Version de Python | `3.11.11` |

## Frontend

| Réglage | Valeur |
|---|---|
| Dossier racine | `legume-detector-frontend` |
| Commande de build | `npm install && npm run build` |
| Dossier publié | `dist` |

## Liste de contrôle

- Définissez `VITE_API_URL` avec l'URL publique du backend.
- Ajoutez l'URL publique du frontend à `ALLOWED_ORIGINS`.
- Utilisez un stockage persistant pour `historique.db`.
- Protégez le point de suppression avant toute mise en ligne publique.
