
from sqlalchemy.orm import Session

from app.models.notebooks import Notebooks
from app.schemas.notebooks import NotebookCreate, NotebookUpdate


# Criar notebook
def criar_notebook(db: Session, dados: NotebookCreate, user_id: int):

    novo_notebook = Notebooks(
        titulo=dados.titulo,
        user_id=user_id
    )

    db.add(novo_notebook)
    db.commit()
    db.refresh(novo_notebook)

    return novo_notebook


# Buscar notebook pelo ID, pertencente ao usuário
def buscar_notebook_por_id(db: Session, notebook_id: int, user_id: int):

    return db.query(Notebooks).filter(
        Notebooks.id == notebook_id,
        Notebooks.user_id == user_id
    ).first()


# Listar notebooks do usuário
def listar_notebooks(db: Session, user_id: int):

    return db.query(Notebooks).filter(
        Notebooks.user_id == user_id
    ).all()


# Atualizar notebook
def atualizar_notebook(
    db: Session,
    notebook_id: int,
    dados: NotebookUpdate,
    user_id: int
):

    notebook = buscar_notebook_por_id(db, notebook_id, user_id)

    if notebook is None:
        return None

    dados_atualizados = dados.model_dump(exclude_unset=True)

    for campo, valor in dados_atualizados.items():
        setattr(notebook, campo, valor)

    db.commit()
    db.refresh(notebook)

    return notebook


# Excluir notebook
def excluir_notebook(db: Session, notebook_id: int, user_id: int):

    notebook = buscar_notebook_por_id(db, notebook_id, user_id)

    if notebook is None:
        return None

    db.delete(notebook)
    db.commit()

    return notebook
