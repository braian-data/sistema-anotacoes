from sqlalchemy.orm import Session
from pwdlib import PasswordHash

from app.models.usuario import Usuario
from app.schemas.usuario import UsuarioCreate, UsuarioUpdate


password_hash = PasswordHash.recommended()


# CREATE - Criar usuário
def criar_usuario(db: Session, dados: UsuarioCreate):

    senha_hash = password_hash.hash(dados.senha)

    novo_usuario = Usuario(
        nome=dados.nome,
        email=dados.email,
        senha_hash=senha_hash
    )

    db.add(novo_usuario)
    db.commit()
    db.refresh(novo_usuario) 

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
    dados: UsuarioUpdate
):

    usuario = buscar_usuario_por_id(db, usuario_id)

    if usuario is None:
        return None

    dados_atualizados = dados.model_dump(exclude_unset=True)

    if "senha" in dados_atualizados:
        senha = dados_atualizados.pop("senha")
        dados_atualizados["senha_hash"] = password_hash.hash(senha)

    for campo, valor in dados_atualizados.items():
        setattr(usuario, campo, valor)

    db.commit()
    db.refresh(usuario)

    return usuario


# DELETE - Excluir usuário
def excluir_usuario(db: Session, usuario_id: int):

    usuario = buscar_usuario_por_id(db, usuario_id)

    if usuario is None:
        return None

    db.delete(usuario)
    db.commit()

    return usuario
