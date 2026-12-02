
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.utils.Auth import get_current_user

from app.services.chat_service import (
    create_conversation as create_conversation_service,
    list_conversations as list_conversations_service,
    delete_conversation as delete_conversation_service,
)

from app.schemas.conversation import (
    ConversationCreate,
    ConversationResponse,
)

router = APIRouter(prefix="/chats", tags=["chats"])


@router.post("/", response_model=ConversationResponse)
def create_conversation_route(
    payload: ConversationCreate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return create_conversation_service(
        payload.document_id,
        current_user,
        db,
    )


@router.get("/", response_model=list[ConversationResponse])
def list_conversations_route(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return list_conversations_service(current_user, db)


@router.delete("/{conversation_id}", status_code=204)
def delete_conversation_route(
    conversation_id: int,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    delete_conversation_service(
        conversation_id,
        current_user,
        db,
    )
