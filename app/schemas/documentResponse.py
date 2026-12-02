
from pydantic import BaseModel, ConfigDict
from datetime import datetime


class DocumentOut(BaseModel):
    id: int
    filename: str
    total_pages: int
    total_chunks: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class DocumentListResponse(BaseModel):
    documents: list[DocumentOut]
    message: str
