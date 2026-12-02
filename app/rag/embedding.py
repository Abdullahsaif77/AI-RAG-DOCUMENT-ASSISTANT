from langchain_google_genai import GoogleGenerativeAIEmbeddings
from app.config import settings


def get_embeddings():
    embeddings = GoogleGenerativeAIEmbeddings(
        model="gemini-embedding-001",
        google_api_key=settings.GEMINI_API_KEY
    )

    return embeddings