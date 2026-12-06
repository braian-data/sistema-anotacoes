
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi import HTTPException

from app.models.user import Usuario
from app.schemas.users import UserCreate, UserUpdate
from app.core.security import hash_password


# CREATE - Criar usuário
def criar_usuario(db: Session, dados: UserCreate):

    novo_usuario = Usuario(
        username=dados.username,
        email=dados.email,
        password_hash=hash_password(dados.password)
    )

    try:
        db.add(novo_usuario)
        db.commit()
        db.refresh(novo_usuario)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Email ou username já cadastrado."
        )

    return novo_usuario


# READ - Buscar usuário pelo ID
def buscar_usuario_por_id(db: Session, usuario_id: int):

    return db.query(Usuario).filter(
        Usuario.id == usuario_id
    ).first()


# READ - Buscar usuário pelo email
def buscar_usuario_por_email(db: Session, email: str):

    return db.query(Usuario).filter(
        Usuario.email == email
    ).first()


# READ - Listar usuários
def listar_usuarios(db: Session, skip: int = 0, limit: int = 100):

    return db.query(Usuario).offset(skip).limit(limit).all()


# UPDATE - Atualizar usuário
def atualizar_usuario(
    db: Session,
    usuario_id: int,
    dados: UserUpdate
):

    usuario = buscar_usuario_por_id(db, usuario_id)

    if usuario is None:
        return None

    dados_atualizados = dados.model_dump(exclude_unset=True)

    if "password" in dados_atualizados:
        senha = dados_atualizados.pop("password")
        dados_atualizados["password_hash"] = hash_password(senha)

    for campo, valor in dados_atualizados.items():
        setattr(usuario, campo, valor)

    try:
        db.commit()
        db.refresh(usuario)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Email ou username já cadastrado."
        )

    return usuario


# DELETE - Excluir usuário
def excluir_usuario(db: Session, usuario_id: int):

    usuario = buscar_usuario_por_id(db, usuario_id)

    if usuario is None:
        return None

    db.delete(usuario)
    db.commit()

    return usuario
