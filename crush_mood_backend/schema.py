# schema.py
from pydantic import BaseModel
from typing import List

class EmotionText(BaseModel):
    text: str
    label: str  # "Upset", "Neutral", "Happy", or "Flirty"

class EmotionDataset(BaseModel):
    messages: List[EmotionText]
