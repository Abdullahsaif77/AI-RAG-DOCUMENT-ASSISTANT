from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.model.user import User
from app.utils.password import hash_password, verify_password
from app.utils.Auth import create_access_token # Import from Auth.py now

def register_user(db: Session, data: UserCreate) -> User:
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=400, detail="email already taken")

    user = User(
        username=data.username, 
        email=data.email, 
        hashed_password=hash_password(data.password)
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

def authenticate_user(db: Session, email: str, password: str) -> dict:
    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",   
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Create the token putting the user's email in the "sub" (subject) claim
    access_token = create_access_token(data={"sub": user.email})
    
    return {"access_token": access_token, "token_type": "bearer"}