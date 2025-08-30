from typing import List, Optional
from pydantic import BaseModel
from .utils.prompt import ClientMessage


class Request(BaseModel):
    messages: List[ClientMessage]


class User(BaseModel):
    id: str
    email: str
    full_name: Optional[str] = None


class HealthRecommendation(BaseModel):
    type: str
    title: str
    description: str


class BloodworkResults(BaseModel):
    glucose: int
    cholesterol: int


class FileUploadResponse(BaseModel):
    user_id: str
    file_name: str
    status: str
    results: BloodworkResults


class AIRecommendationsResponse(BaseModel):
    user_id: str
    recommendations: List[HealthRecommendation]
