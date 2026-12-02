
from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Any


class ChatRequest(BaseModel):
    content: str


class ChatResponse(BaseModel):
    conversation_id: int
    answer: str
    sources: list[dict[str, Any]] = []


class MessageResponse(BaseModel):
    id: int
    conversation_id: int
    role: str
    content: str
    sources: list[dict[str, Any]] | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
