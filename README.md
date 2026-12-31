# Détecteur de fraîcheur des fruits et légumes

Envoyez ou prenez une photo d'un fruit ou d'un légume pour savoir s'il paraît sain ou pourri.

## Fonctionnalités

- Envoi d'une photo par glisser-déposer, sélection de fichier ou appareil photo
- Classification en 29 classes : 14 produits, sains ou pourris, plus « non reconnu »
- Score de confiance pour chaque analyse
- Historique des produits analysés avec une durée de conservation indicative
- Option frigo, recherche, filtres et tri dans l'historique

## Organisation du dépôt

| Chemin | Contenu |
|---|---|
| `backend-api/` | Serveur FastAPI et modèle Keras |
| `legume-detector-frontend/` | Application web Vue 3 |
| `fruit_and_non_fruit_name.ipynb` | Notebook d'entraînement et d'évaluation |
| `docs/` | Documentation du projet |
| `.python-version` | Version de Python (3.11.11) |

## Démarrage rapide

Démarrez le backend :

```bash
cd backend-api
python -m venv venv
venv\Scripts\activate        # macOS / Linux : source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Démarrez le frontend dans un second terminal :

```bash
cd legume-detector-frontend
npm install
cp .env.example .env
npm run dev
```

L'application est servie sur `http://localhost:5173` et l'API sur `http://127.0.0.1:8000`.

## Documentation

- [Architecture](docs/architecture.md)
- [Prise en main](docs/getting-started.md)
- [Référence de l'API](docs/api.md)
- [Backend](docs/backend.md)
- [Frontend](docs/frontend.md)
- [Modèle et entraînement](docs/model.md)
- [Configuration](docs/configuration.md)
- [Tests](docs/testing.md)
- [Déploiement](docs/deployment.md)
- [Contribuer](docs/contributing.md)

## Avertissement

Le verdict repose uniquement sur l'aspect visuel. Il ne garantit pas la sécurité alimentaire.
