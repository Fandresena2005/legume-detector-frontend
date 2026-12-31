# Tests

## Tests du backend

```bash
cd backend-api
pip install pytest httpx
pytest tests/ -v
```

Les tests chargent le vrai modèle, TensorFlow doit donc être installé.

Les prédictions réussies pendant les tests sont écrites dans la base d'historique.
