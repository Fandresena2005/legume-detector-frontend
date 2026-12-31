# Backend

Le backend est une application FastAPI située dans `backend-api/`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `app/main.py` | Application, CORS, gestion des erreurs, `/` et `/predict` |
| `app/model.py` | Chargement du modèle et inférence |
| `app/preprocessing.py` | Décodage et redimensionnement des images |
| `app/historique.py` | Historique SQLite et ses routes |
| `app/config.py` | Réglages issus de l'environnement |
| `app/schemas.py` | Modèles de réponse Pydantic |
| `app/classes.json` | Liste ordonnée des 29 classes |
| `scripts/calibrate.py` | Ancienne vérification de l'ordre des classes |
| `tests/test_api.py` | Tests de l'API |

## Démarrage

Le modèle est chargé une seule fois, dans le gestionnaire `lifespan` de FastAPI.

Le démarrage échoue si le modèle ne peut pas être lu.

Il échoue aussi si la taille de sortie du modèle diffère du nombre de classes.

## Prétraitement

1. Décoder les octets avec Pillow.
2. Rejeter les fichiers qui ne sont pas des images valides.
3. Convertir en RGB.
4. Redimensionner en 224x224 avec un rééchantillonnage bilinéaire.
5. Renvoyer un tableau `float32` de forme `(1, 224, 224, 3)`.

Les pixels restent entre 0 et 255. Le modèle les normalise lui-même.

## Inférence

- La classe la plus probable donne `prediction`, `nom` et `confidence`.
- Les noms de classes suivent le format `Produit__Etat`.
- `probabilities` additionne toutes les classes d'un même état.

## Historique

La table `historique` est créée à l'import du module.

| Colonne | Type | Contenu |
|---|---|---|
| `id` | entier | Clé primaire |
| `date` | texte | Horodatage ISO, heure locale du serveur |
| `resultat` | texte | `Nom : état` |
| `confiance` | réel | Pourcentage de confiance |
| `suggestion` | texte | Conseil calculé par `suggerer` |

Un échec d'écriture dans l'historique est journalisé et ne bloque pas la prédiction.

## Comportement de sécurité

- Les erreurs internes sont journalisées et jamais envoyées au client.
- Le CORS est limité à `ALLOWED_ORIGINS`.
- Il n'y a aucune authentification.
