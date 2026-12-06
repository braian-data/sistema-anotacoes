import os
    
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
load_dotenv()

DATABASE_URL = os.environ["DATABASE_URL"] #guarda o endereço

engine = create_engine(DATABASE_URL) #central de conexões

SessionLocal = sessionmaker(bind=engine) #fábrica de sessões


class Base(DeclarativeBase):
    pass


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()