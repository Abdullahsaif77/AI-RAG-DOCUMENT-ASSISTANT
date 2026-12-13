from pathlib import Path
import os
import shutil
import uuid

from fastapi import HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.model.document import Document
from app.model.user import User
from app.rag.embedding import get_embeddings
from app.rag.loader import load_documents
from app.rag.splitter import split_documents
from app.rag.vectorstore import create_vectorStore



def process_document(
    filename: str, 
    file: UploadFile, 
    UPLOAD_DIR: str, 
    current_user: User, 
    db: Session
) -> dict:
    try:
        if not file.filename or not file.filename.lower().endswith(".pdf"):
            raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
        user = current_user

        os.makedirs(UPLOAD_DIR, exist_ok=True)

        safe_name = f"{uuid.uuid4()}{Path(file.filename).suffix}"
        file_path = os.path.join(UPLOAD_DIR, safe_name)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        documents = load_documents(file_path)
        chunks = split_documents(documents)

        embedding = get_embeddings()
       

        new_document = Document(
            filename=filename,
            file_path=file_path,
            total_pages=len(documents),
            total_chunks=len(chunks),
            owner_id=current_user.id 
        )
        
        

        db.add(new_document)
        db.commit()
        db.refresh(new_document)
        
        create_vectorStore(
            chunks=chunks, 
            embeddings=embedding, 
            user_id=current_user.id, 
            document_id=new_document.id
        )

        return {
            "total_pages": len(documents),
            "total_chunks": len(chunks),
        }

    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise e

        
def delete_document(id: int, current_user: User, db: Session):
    try:
        if id is None:
            raise HTTPException(status_code=400, detail="Id is required")
         
        
        document = db.query(Document).filter(
            Document.id == id,
            Document.owner_id == current_user.id
        ).first()
         
        if document is None:
            raise HTTPException(status_code=404, detail="Document not found")
         
        db.delete(document)
        db.commit()
         
        return {
            "message": f"Document {id} deleted successfully"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise e
            
            
def get_documents(current_user: User, db: Session):
    try:
       
        documents = db.query(Document).filter(
            Document.owner_id == current_user.id
        ).all()
        
        if not documents:
           
            return {
                "documents": [],
                "message": "No documents found for this user",
            }

        return {
            "documents": documents,
            "message": "All documents fetched successfully",
        }

    except Exception as e:
        raise e