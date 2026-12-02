from fastapi import HTTPException

from app.model.conversation import conversation as ConversationModel
from app.model.document import Document
from fastapi import HTTPException


def create_conversation(document_id: int, current_user, db):
    document = db.query(Document).filter(
        Document.id == document_id,
        Document.owner_id == current_user.id,
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found",
        )

    new_conversation = ConversationModel(
        document_id=document_id,
        user_id=current_user.id,
        title=document.filename,
    )

    db.add(new_conversation)
    db.commit()
    db.refresh(new_conversation)

    return new_conversation


def list_conversations(current_user, db):
    return (
        db.query(ConversationModel)
        .filter(ConversationModel.user_id == current_user.id)
        .order_by(ConversationModel.created_at.desc())
        .all()
    )


def delete_conversation(conversation_id: int, current_user, db):
    chat = db.query(ConversationModel).filter(
        ConversationModel.id == conversation_id,
        ConversationModel.user_id == current_user.id,
    ).first()

    if not chat:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    db.delete(chat)
    db.commit()
