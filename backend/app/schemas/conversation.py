
from pydantic import BaseModel, ConfigDict
from datetime import datetime


class ConversationCreate(BaseModel):
    document_id: int


class ConversationResponse(BaseModel):
    id: int
    title: str
    document_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
