from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine
from app.routes.authRoutes import router as auth_router
from app.routes.loadDocument import router as document_router
from app.routes.chatRoutes import router as Chat_router
from app.routes.messages import router as message_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI-ASSISTENT",
    description="AI-powered PDF question answering application",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(document_router)
app.include_router(Chat_router)
app.include_router(message_router)