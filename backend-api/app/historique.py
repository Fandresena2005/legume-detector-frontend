import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path

from fastapi import APIRouter

DB = Path(__file__).parent / "historique.db"
router = APIRouter(prefix="/historique", tags=["historique"])


def requete(sql, params=()):
    with closing(sqlite3.connect(DB)) as con, con:
        con.row_factory = sqlite3.Row
        return [dict(ligne) for ligne in con.execute(sql, params).fetchall()]


requete("""CREATE TABLE IF NOT EXISTS historique (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT, resultat TEXT, confiance REAL, suggestion TEXT)""")


def suggerer(resultat: str, confiance: float) -> str:
    r = resultat.lower()
    if "autre" in r:
        return "Aucun fruit ou légume reconnu : essayez une autre photo."
    if confiance < 70:
        return "Résultat incertain : reprenez une photo nette et bien éclairée."
    if "rotten" in r or "stale" in r or "pourri" in r:
        return "Produit probablement abîmé : ne le consommez pas et séparez-le des autres."
    if "healthy" in r or "fresh" in r or r.startswith("sain"):
        return "Aspect frais : conservez-le bien et vérifiez-le avant de le consommer."
    return "Résultat non reconnu : vérifiez le produit vous-même."


def enregistrer(resultat: str, confiance: float) -> None:
    requete(
        "INSERT INTO historique (date, resultat, confiance, suggestion) VALUES (?, ?, ?, ?)",
        (datetime.now().isoformat(timespec="seconds"), resultat, confiance,
         suggerer(resultat, confiance)),
    )


@router.get("")
def lister():
    return requete("SELECT * FROM historique ORDER BY id DESC LIMIT 200")


@router.delete("/{ligne_id}")
def supprimer(ligne_id: int):
    requete("DELETE FROM historique WHERE id = ?", (ligne_id,))
    return {"status": "success"}
