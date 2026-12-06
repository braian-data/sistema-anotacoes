
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud.crud_usuario import buscar_usuario_por_email
from app.schemas.auth import UserLogin, TokenResponse
from app.core.security import verify_password, create_access_token


router = APIRouter(prefix="/auth", tags=["Autenticação"])


@router.post("/login", response_model=TokenResponse)
def login(dados: UserLogin, db: Session = Depends(get_db)):

    usuario = buscar_usuario_por_email(db, dados.email)

    if not usuario or not verify_password(dados.password, usuario.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    token = create_access_token(usuario.id)

    return {
        "access_token": token,
        "token_type": "bearer"
    }
