
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from app.config import settings


model = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    google_api_key=settings.GEMINI_API_KEY,
    temperature=0.3
)


prompt = ChatPromptTemplate.from_messages([
    ("system", """
    You are a helpful document assistant.

    Answer the user's question using only the provided context.

    If the answer is not available in the context,
    tell the user that you cannot find it in the uploaded documents.

    Context:
    {context}
    """),
    ("human", "{question}")
])


parser = StrOutputParser()


def generate_answer(question: str, relevant_chunks):

    context = "\n\n".join(
        chunk.page_content for chunk in relevant_chunks
    )

    main_chain = prompt | model | parser

    answer = main_chain.invoke({
        "context": context,
        "question": question
    })

    sources = []

    for index, chunk in enumerate(relevant_chunks, start=1):

        page = chunk.metadata.get("page")

        sources.append({
            "source_id": index,
            "content": chunk.page_content,
            "page": page + 1 if isinstance(page, int) else None,
            "filename": chunk.metadata.get("filename"),
        })

    return {
        "answer": answer,
        "sources": sources
    }
