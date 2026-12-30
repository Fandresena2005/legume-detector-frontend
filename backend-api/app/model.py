"""Chargement et inférence du modèle EfficientNetB0 à 29 classes."""
import json
import logging
from pathlib import Path

import numpy as np
import tensorflow as tf

from app.config import MODEL_PATH

logger = logging.getLogger(__name__)

CLASSES = json.loads((Path(__file__).parent / "classes.json").read_text(encoding="utf-8"))

NOMS = {
    "Apple": "Pomme", "Banana": "Banane", "Bellpepper": "Poivron", "Carrot": "Carotte",
    "Cucumber": "Concombre", "Grape": "Raisin", "Guava": "Goyave", "Jujube": "Jujube",
    "Mango": "Mangue", "Orange": "Orange", "Pomegranate": "Grenade",
    "Potato": "Pomme de terre", "Strawberry": "Fraise", "Tomato": "Tomate",
}

_model = None


def load_model() -> None:
    global _model
    if _model is not None:
        return
    try:
        _model = tf.keras.models.load_model(MODEL_PATH)
        logger.info("Modèle chargé depuis %s", MODEL_PATH)
    except Exception as exc:
        logger.exception("Échec du chargement du modèle")
        raise RuntimeError("Impossible de charger le modèle d'IA.") from exc
    if _model.output_shape[-1] != len(CLASSES):
        raise RuntimeError("Le modèle et classes.json ne correspondent pas.")


def is_model_loaded() -> bool:
    return _model is not None


def _etat(classe: str) -> str:
    return "autre" if classe == "autre" else classe.split("__")[1].lower()


def predict(img_array: np.ndarray) -> dict:
    """img_array : (1, 224, 224, 3), pixels bruts 0-255."""
    if _model is None:
        raise RuntimeError("Le modèle n'est pas encore chargé.")

    probas = _model.predict(img_array, verbose=0)[0]
    i = int(np.argmax(probas))
    classe = CLASSES[i]

    totaux = {"healthy": 0.0, "rotten": 0.0, "autre": 0.0}
    for c, p in zip(CLASSES, probas):
        totaux[_etat(c)] += float(p)

    return {
        "prediction": _etat(classe),
        "nom": "Non reconnu" if classe == "autre" else NOMS.get(classe.split("__")[0], classe),
        "confidence": min(round(float(probas[i]) * 100, 2), 100.0),
        "probabilities": {k: min(round(v * 100, 2), 100.0) for k, v in totaux.items()},
    }