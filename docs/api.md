# Référence de l'API

URL de base en développement local : `http://127.0.0.1:8000`.

La documentation interactive est disponible sur `/docs` et `/redoc`.

## Points d'accès

| Méthode | Chemin | Description |
|---|---|---|
| GET | `/` | Vérification de l'état |
| POST | `/predict` | Analyser une image |
| GET | `/historique` | Lister les 200 dernières analyses |
| DELETE | `/historique/{ligne_id}` | Supprimer une entrée de l'historique |

## GET /

```json
{"message": "Fruit & Vegetable Detection API", "status": "running"}
```

## POST /predict

Le corps est au format `multipart/form-data` avec un seul champ nommé `file`.

```bash
curl -X POST http://127.0.0.1:8000/predict -F "file=@photo.jpg"
```

### Fichiers acceptés

- Extensions : `.jpg`, `.jpeg`, `.png`
- Types de contenu : `image/jpeg`, `image/jpg`, `image/png`
- Taille maximale : 10 Mo par défaut

### Réponse

```json
{
  "status": "success",
  "prediction": "healthy",
  "nom": "Pomme",
  "confidence": 94.72,
  "probabilities": {"healthy": 95.1, "rotten": 4.2, "autre": 0.7}
}
```

### Champs de la réponse

| Champ | Type | Description |
|---|---|---|
| `status` | chaîne | `success` |
| `prediction` | chaîne | `healthy`, `rotten` ou `autre` |
| `nom` | chaîne | Nom français du produit, ou `Non reconnu` |
| `confidence` | nombre | Probabilité de la classe retenue, de 0 à 100 |
| `probabilities` | objet | Probabilité cumulée par état |

## GET /historique

Renvoie les entrées les plus récentes en premier.

```json
[
  {
    "id": 12,
    "date": "2026-12-31T10:15:00",
    "resultat": "Pomme : healthy",
    "confiance": 94.72,
    "suggestion": "Aspect frais : conservez-le bien et vérifiez-le avant de le consommer."
  }
]
```

## DELETE /historique/{ligne_id}

```bash
curl -X DELETE http://127.0.0.1:8000/historique/12
```

La réponse est `{"status": "success"}`, même lorsque l'identifiant n'existe pas.

## Erreurs

Les erreurs renvoyées par l'application suivent ce format :

```json
{"status": "error", "message": "Description de l'erreur."}
```

| Code | Cause |
|---|---|
| 400 | Fichier absent, vide, trop volumineux, non pris en charge ou corrompu |
| 500 | Échec du prétraitement, de l'inférence ou erreur interne |
| 503 | Modèle pas encore chargé |
