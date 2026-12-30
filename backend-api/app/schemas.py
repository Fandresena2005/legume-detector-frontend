from typing import Optional
from pydantic import BaseModel, Field


class PredictionResponse(BaseModel):
    status: str = "success"
    prediction: str = Field(..., description="'healthy', 'rotten' ou 'autre'")
    nom: str = Field(..., description="Nom du fruit ou légume")
    confidence: float = Field(..., ge=0, le=100, description="Confiance en pourcentage")
    probabilities: Optional[dict] = None


class ErrorResponse(BaseModel):
    status: str = "error"
    message: str


class RootResponse(BaseModel):
    message: str = "Fruit & Vegetable Detection API"
    status: str = "running"