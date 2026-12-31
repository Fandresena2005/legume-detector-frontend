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
