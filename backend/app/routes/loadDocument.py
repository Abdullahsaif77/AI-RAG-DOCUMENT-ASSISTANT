from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session

from app.services.document import process_document, delete_document, get_documents
from app.schemas.documentResponse import DocumentListResponse
from app.utils.Auth import get_current_user
from app.model.user import User
from app.database.connection import get_db
from app.model.document import Document
from fastapi.responses import FileResponse
import os

router = APIRouter(prefix="/upload", tags=["documents"])

UPLOAD_DIR = "uploads"


@router.post("/", response_model=DocumentListResponse)
async def upload_document(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided")

    try:
        process_document(
            filename=file.filename,
            file=file,
            UPLOAD_DIR=UPLOAD_DIR,
            current_user=current_user,
            db=db,
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

    result = get_documents(current_user=current_user, db=db)
    result["message"] = "Document uploaded successfully"
    return result


@router.delete("/delete/{id}")
def delete_documents(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return delete_document(id=id, current_user=current_user, db=db)


@router.get("/get", response_model=DocumentListResponse)
def get_document(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return get_documents(current_user=current_user, db=db)


@router.get("/file/{id}")
def get_document_file(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    document = db.query(Document).filter(
        Document.id == id,
        Document.owner_id == current_user.id
    ).first()

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found"
        )

    if not os.path.isfile(document.file_path):
        raise HTTPException(
            status_code=404,
            detail="PDF file not found"
        )

    return FileResponse(
        path=document.file_path,
        media_type="application/pdf",
        filename=document.filename,
        content_disposition_type="inline"
    )