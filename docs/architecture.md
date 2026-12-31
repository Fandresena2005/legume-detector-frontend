# Architecture

## Vue d'ensemble

Le projet comporte deux applications qui communiquent en HTTP, ainsi qu'un notebook d'entraînement hors ligne.

```text
Navigateur (Vue 3)  --HTTP-->  FastAPI  -->  Modèle Keras
                                  |
                                  +-->  Historique SQLite
```

## Composants

| Composant | Responsabilité |
|---|---|
| Application Vue | Capturer la photo, afficher le verdict et l'historique |
| Serveur FastAPI | Valider les envois, lancer l'inférence, enregistrer les résultats |
| Modèle Keras | Classer l'image parmi 29 classes |
| Base SQLite | Conserver l'historique des analyses |
| Notebook | Construire le jeu de données, entraîner et évaluer le modèle |

## Parcours d'une prédiction

1. L'utilisateur sélectionne une photo dans `ImageUploader.vue`.
2. Le navigateur vérifie le type de fichier et la limite de 10 Mo.
3. `usePrediction` envoie le fichier à `POST /predict`.
4. Le serveur vérifie l'extension, le type de contenu, la taille et que le fichier n'est pas vide.
5. L'image est convertie en RGB et redimensionnée en 224x224.
6. Le modèle renvoie une probabilité par classe.
7. Le serveur enregistre le résultat dans l'historique.
8. Le navigateur affiche le verdict et une bulle de conseil.

## Parcours de l'historique

1. L'application charge `GET /historique` au démarrage.
2. Elle le recharge toutes les 30 secondes et après chaque analyse.
3. Les éléments non reconnus et les résultats sous 70 % de confiance sont masqués.
4. La durée de conservation restante est calculée dans le navigateur.

## Stockage des données

| Donnée | Emplacement |
|---|---|
| Historique des analyses | `backend-api/app/historique.db` |
| Produits placés au frigo | `localStorage` du navigateur, clé `frigo` |
| Table des durées de conservation | `src/composables/freshness.ts` |
| Liste des classes | `backend-api/app/classes.json` |
