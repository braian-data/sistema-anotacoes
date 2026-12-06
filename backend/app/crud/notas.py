from sqlalchemy.orm import Session

from app.models.nota import Nota
from app.schemas.notas import NotasCreate, NotasUpdate


# Criar nota
def criar_nota(db: Session, dados: NotasCreate, notebook_id: int):

    nova_nota = Nota(
        titulo=dados.titulo,
        conteudo=dados.conteudo,
        notebook_id=notebook_id
    )

    db.add(nova_nota)
    db.commit()
    db.refresh(nova_nota)

    return nova_nota


# Buscar nota pelo ID
def buscar_nota_por_id(db: Session, nota_id: int):

    return db.query(Nota).filter(Nota.id == nota_id).first()


# Listar notas de um notebook
def listar_notas(db: Session, notebook_id: int):

    return db.query(Nota).filter(
        Nota.notebook_id == notebook_id
    ).all()


# Atualizar nota
def atualizar_nota(db: Session, nota_id: int, dados: NotasUpdate):

    nota = buscar_nota_por_id(db, nota_id)

    if nota is None:
        return None

    dados_atualizados = dados.model_dump(exclude_unset=True)

    for campo, valor in dados_atualizados.items():
        setattr(nota, campo, valor)

    db.commit()
    db.refresh(nota)

    return nota


# Excluir nota
def excluir_nota(db: Session, nota_id: int):

    nota = buscar_nota_por_id(db, nota_id)

    if nota is None:
        return None

    db.delete(nota)
    db.commit()

    return nota