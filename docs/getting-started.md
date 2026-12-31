# Prise en main

## Prérequis

- Python 3.11 (le dépôt fixe la version 3.11.11)
- Node.js 20.19+ ou 22.12+ (exigé par Vite)
- npm
- Git

## Cloner le dépôt

```bash
git clone https://github.com/Fandresena2005/legume-detector-frontend.git
cd legume-detector-frontend
```

## Installation du backend

Créez et activez un environnement virtuel :

```bash
cd backend-api
python -m venv venv
venv\Scripts\activate        # macOS / Linux : source venv/bin/activate
```

Installez les dépendances :

```bash
pip install -r requirements.txt
```

Créez le fichier d'environnement :

```bash
cp .env.example .env
```

Définissez `MODEL_PATH=models/legume_detector_model.keras` dans `.env`. Le fichier d'exemple pointe encore vers un fichier `.h5` absent du dépôt.

Lancez le serveur :

```bash
uvicorn app.main:app --reload
```

Exécutez cette commande depuis `backend-api/`, car le chemin du modèle est relatif.

## Installation du frontend

```bash
cd legume-detector-frontend
npm install
cp .env.example .env
npm run dev
```

## Vérifier l'installation

1. Ouvrez `http://127.0.0.1:8000/` et vérifiez que le statut est `running`.
2. Ouvrez `http://localhost:5173`.
3. Analysez une photo.
4. Ouvrez « Mes produits » et vérifiez que le produit apparaît.
