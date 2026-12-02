
from app.rag.vectorstore import get_vectorStore


def retrieveChunks(
    question: str,
    user_id: str,
    document_id: str,
    embedding
):
    vectorStore = get_vectorStore(embedding)

    retriever = vectorStore.as_retriever(
        search_type="similarity",
        search_kwargs={
            "k": 4,
            "filter": {
                "$and": [
                    {"user_id": str(user_id)},
                    {"document_id": str(document_id)}
                ]
            }
        }
    )

    return retriever.invoke(question)
