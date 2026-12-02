from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.utils.Auth import get_current_user

from app.services.message_service import (
    list_messages as list_messages_service,
    send_message as send_message_service,
)

from app.schemas.message import ChatRequest, MessageResponse

router = APIRouter(
    prefix="/chats/{conversation_id}/messages",
    tags=["messages"],
)


@router.get("/", response_model=list[MessageResponse])
def get_messages(
    conversation_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return list_messages_service(
        conversation_id,
        current_user,
        db,
    )


@router.post("/", response_model=MessageResponse)
def create_message(
    conversation_id: int,
    payload: ChatRequest,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return send_message_service(
        conversation_id,
        payload.content,
        current_user,
        db,
    )