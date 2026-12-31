# Modèle et entraînement

Le travail est consigné dans `fruit_and_non_fruit_name.ipynb`, écrit pour Google Colab.

## Objectif

Détecter les produits sains ou pourris afin de réduire le gaspillage alimentaire.

## Sources de données

- Jeu Kaggle `muhammad0subhan/fruit-and-vegetable-disease-healthy-vs-rotten`
- Jeu Kaggle `prasunroy/natural-images`, utilisé pour la classe `autre` sans son dossier `fruit`
- Photos personnelles facultatives issues de `mes_photos.zip`, ajoutées à `autre`

## Découpage des données

| Partie | Proportion |
|---|---|
| Entraînement | 80 % |
| Validation | 10 % |
| Test | 10 % |

Le découpage utilise `split-folders` avec la graine 42.

## Modèle

- Base EfficientNetB0
- Entrée de taille 224x224x3
- 29 classes en sortie
- Normalisation incluse dans le modèle

## Ajustement fin

- Les 30 dernières couches de la base sont entraînables.
- L'optimiseur est Adam avec un taux d'apprentissage de 1e-5.
- Des poids de classe compensent le déséquilibre.

## Évaluation

Le notebook affiche la précision sur le test, un rapport de classification et une matrice de confusion.

## Produits reconnus

Pomme, banane, poivron, carotte, concombre, raisin, goyave, jujube, mangue, orange, grenade, pomme de terre, fraise et tomate.

## Remplacer le modèle

1. Enregistrez le nouveau modèle au format `.keras`.
2. Mettez à jour `app/classes.json` dans l'ordre des classes d'entraînement.
3. Mettez à jour `NOMS` dans `app/model.py` pour les nouveaux produits.
4. Mettez à jour la table des durées dans `freshness.ts`.

## Identifiants Kaggle

Lisez le jeton depuis un secret Colab. Ne l'écrivez jamais dans une cellule du notebook.
