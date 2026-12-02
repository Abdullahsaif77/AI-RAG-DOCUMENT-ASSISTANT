
from fastapi import HTTPException

from app.model.conversation import conversation as ConversationModel
from app.model.message import Message

from app.rag.embedding import get_embeddings
from app.rag.retriever import retrieveChunks
from app.rag.chain import generate_answer


def list_messages(conversation_id: int, current_user, db):
    chat = db.query(ConversationModel).filter(
        ConversationModel.id == conversation_id,
        ConversationModel.user_id == current_user.id,
    ).first()

    if not chat:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    return (
        db.query(Message)
        .filter(Message.conversation_id == conversation_id)
        .order_by(Message.created_at.asc(), Message.id.asc())
        .all()
    )


def send_message(conversation_id: int, question: str, current_user, db):
    chat = db.query(ConversationModel).filter(
        ConversationModel.id == conversation_id,
        ConversationModel.user_id == current_user.id,
    ).first()

    if not chat:
        raise HTTPException(
            status_code=404,
            detail="Conversation not found",
        )

    user_message = Message(
        conversation_id=chat.id,
        role="user",
        content=question,
    )

    db.add(user_message)
    db.commit()

    try:
        embeddings = get_embeddings()

        chunks = retrieveChunks(
            question,
            current_user.id,
            chat.document_id,
            embeddings,
        )

        result = generate_answer(question, chunks)

        assistant_message = Message(
            conversation_id=chat.id,
            role="assistant",
            content=result["answer"],
            sources=result["sources"],
        )

        db.add(assistant_message)
        db.commit()
        db.refresh(assistant_message)

        return assistant_message

    except Exception:
        db.rollback()
        raise
