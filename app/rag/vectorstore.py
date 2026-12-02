
import os
from langchain_chroma import Chroma
from app.config import settings


def create_vectorStore(chunks, embeddings, user_id, document_id):

    for chunk in chunks:
        chunk.metadata["user_id"] = str(user_id)
        chunk.metadata["document_id"] = str(document_id)

        source_path = chunk.metadata.get("source", "")
        chunk.metadata["filename"] = (
            source_path.replace("\\", "/").split("/")[-1]
            if source_path
            else "Uploaded document"
        )

    vectorStore = Chroma.from_documents(
        documents=chunks,
        embedding=embeddings,
        persist_directory=settings.CHROMA_PERSIST_DIRECTORY,
        collection_name="documents"
    )

    return vectorStore


def get_vectorStore(embeddings):

    vectorStore = Chroma(
        collection_name="documents",
        embedding_function=embeddings,
        persist_directory=settings.CHROMA_PERSIST_DIRECTORY
    )

    return vectorStore
