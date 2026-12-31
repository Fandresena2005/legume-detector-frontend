# Tests

## Tests du backend

```bash
cd backend-api
pip install pytest httpx
pytest tests/ -v
```

Les tests chargent le vrai modèle, TensorFlow doit donc être installé.

Les prédictions réussies pendant les tests sont écrites dans la base d'historique.

## Cas couverts

- État du point d'accès racine
- Prédiction avec un JPEG valide
- Prédiction avec un PNG valide
- Extension non prise en charge
- Fichier vide
- Image corrompue

## Cas non couverts

- Points d'accès de l'historique
- Limite de taille des fichiers
- Code du frontend

## Vérifications du frontend

```bash
cd legume-detector-frontend
npm run build
```
