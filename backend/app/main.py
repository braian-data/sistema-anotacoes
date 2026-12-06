from fastapi import Depends, FastAPI
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.routes import usuarios, notebooks, notas
from app.routes import auth
from app.database import get_db
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Sistema de Anotações")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# routers
app.include_router(usuarios.router)
app.include_router(notebooks.router)
app.include_router(notas.router)
app.include_router(auth.router)

@app.get("/health")
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"status": "ok", "database": "connected"}

