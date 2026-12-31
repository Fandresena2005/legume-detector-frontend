# Frontend

L'application web utilise Vue 3, TypeScript, Vite 8 et Tailwind CSS 4.

## Scripts

| Commande | Action |
|---|---|
| `npm run dev` | Serveur de développement sur le port 5173 |
| `npm run build` | Vérification des types et build de production |
| `npm run preview` | Servir le build de production |

## Composants

| Composant | Rôle |
|---|---|
| `App.vue` | Page d'accueil, section d'analyse et navigation |
| `ImageUploader.vue` | Glisser-déposer, appareil photo, aperçu et contrôles du fichier |
| `PredictionResult.vue` | Carte du verdict et barre de confiance |
| `LoadingSpinner.vue` | Indicateur de chargement |
| `Historique.vue` | Grille des produits, filtres, tri et retrait |
| `SuggestionBubble.vue` | Conseil flottant après une analyse |
| `HelloWorld.vue` | Composant du modèle Vite, non utilisé |

## Composables

| Fichier | Rôle |
|---|---|
| `usePrediction.ts` | Appelle `/predict` et gère les erreurs |
| `useHistorique.ts` | Charge et supprime l'historique, mémorise les choix du frigo |
| `freshness.ts` | Durées de conservation, état et texte de conseil |

## Navigation

Il n'y a pas de routeur. L'ancre `#historique` de l'URL affiche la page d'historique.

## Affichage du verdict

| Condition | Verdict |
|---|---|
| `prediction` vaut `autre` | Non reconnu |
| Confiance inférieure à 70 % | Incertain |
| `prediction` vaut `rotten` | Pourri |
| Sinon | Sain |

## État de conservation

| Statut | Règle |
|---|---|
| `jeter` | Détecté pourri |
| `verifier` | 0 % de la durée restante |
| `vite` | 40 % ou moins restants |
| `sain` | Plus de 40 % restants |

## Durées de conservation

Les durées de `freshness.ts` sont indicatives, en jours.

Les valeurs marquées `estimate` n'ont pas été vérifiées auprès d'une source.

## Alias d'import

`@` désigne le dossier `src/`.
