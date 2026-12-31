# Configuration

## Variables du backend

Définissez-les dans `backend-api/.env`.

| Variable | Valeur par défaut | Description |
|---|---|---|
| `MODEL_PATH` | `models/legume_detector_model.keras` | Fichier du modèle |
| `ALLOWED_ORIGINS` | `http://localhost:3000,http://localhost:5173` | Origines CORS |
| `MAX_FILE_SIZE_MB` | `10` | Taille maximale d'un envoi |
| `CLASS_NAMES` | `sain,pourri` | Héritage, non utilisé pour l'inférence |

## Variables du frontend

Définissez-les dans `legume-detector-frontend/.env`.

| Variable | Valeur par défaut | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000` | URL de base du backend |

## Remarques

Vite lit `VITE_API_URL` au moment du build.

Le navigateur impose aussi une limite fixe de 10 Mo dans `ImageUploader.vue`.

Ne validez jamais les fichiers `.env` dans Git.
