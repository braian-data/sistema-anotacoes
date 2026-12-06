
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud import crud_notebooks
from app.schemas.notebooks import NotebookCreate, NotebookUpdate, NotebookResponse
from app.core.dependencies import get_current_user
from app.models.user import Usuario


router = APIRouter(prefix="/notebooks", tags=["Notebooks"])


# Criar notebook
@router.post(
    "/",
    response_model=NotebookResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_notebook(
    dados: NotebookCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    return crud_notebooks.criar_notebook(db, dados, usuario.id)


# Buscar notebook
@router.get("/{notebook_id}", response_model=NotebookResponse)
def buscar_notebook(
    notebook_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    notebook = crud_notebooks.buscar_notebook_por_id(
        db, notebook_id, usuario.id
    )

    if notebook is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notebook não encontrado."
        )

    return notebook


# Listar notebooks
@router.get("/", response_model=list[NotebookResponse])
def listar_notebooks(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    return crud_notebooks.listar_notebooks(db, usuario.id)


# Atualizar notebook
@router.put("/{notebook_id}", response_model=NotebookResponse)
def atualizar_notebook(
    notebook_id: int,
    dados: NotebookUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    notebook = crud_notebooks.atualizar_notebook(
        db, notebook_id, dados, usuario.id
    )

    if notebook is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notebook não encontrado."
        )

    return notebook


# Excluir notebook
@router.delete("/{notebook_id}", status_code=status.HTTP_204_NO_CONTENT)
def excluir_notebook(
    notebook_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    notebook = crud_notebooks.excluir_notebook(
        db, notebook_id, usuario.id
    )

    if notebook is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Notebook não encontrado."
        )

    return None
