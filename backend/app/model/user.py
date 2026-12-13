from app.database.connection import Base
from sqlalchemy import Integer , String , Column
from sqlalchemy.orm import relationship , Mapped 
from typing import List

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String , unique=True , index=True , nullable=False)
    hashed_password = Column(String, nullable=False)
    
    documents: Mapped[List["Document"]] = relationship(
        back_populates="owner",
        cascade="all, delete-orphan",
    )