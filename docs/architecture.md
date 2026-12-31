# Architecture

## Vue d'ensemble

Le projet comporte deux applications qui communiquent en HTTP, ainsi qu'un notebook d'entraînement hors ligne.

```text
Navigateur (Vue 3)  --HTTP-->  FastAPI  -->  Modèle Keras
                                  |
                                  +-->  Historique SQLite
```
