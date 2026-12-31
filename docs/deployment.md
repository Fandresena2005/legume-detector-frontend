# Déploiement

Le dépôt ne contient aucun fichier de configuration de déploiement. L'historique Git mentionne Render pour la version de Python.

## Backend

| Réglage | Valeur |
|---|---|
| Dossier racine | `backend-api` |
| Commande de build | `pip install -r requirements.txt` |
| Commande de démarrage | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
