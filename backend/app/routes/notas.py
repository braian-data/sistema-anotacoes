
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud import crud_notas, crud_notebooks
from app.schemas.notas import NotasCreate, NotasUpdate, NotasResponse
from app.core.dependencies import get_current_user
from app.models.user import Usuario


router = APIRouter(prefix="/notas", tags=["Notas"])


# Criar nota
@router.post(
    "/",
    response_model=NotasResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_nota(
    dados: NotasCreate,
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

    return crud_notas.criar_nota(db, dados, notebook_id)


# Buscar nota
@router.get("/{nota_id}", response_model=NotasResponse)
def buscar_nota(
    nota_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    nota = crud_notas.buscar_nota_por_id(
        db, nota_id, usuario.id
    )

    if nota is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Nota não encontrada."
        )

    return nota


# Listar notas de um notebook
@router.get("/", response_model=list[NotasResponse])
def listar_notas(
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

    return crud_notas.listar_notas(db, notebook_id)


# Atualizar nota
@router.put("/{nota_id}", response_model=NotasResponse)
def atualizar_nota(
    nota_id: int,
    dados: NotasUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    nota = crud_notas.atualizar_nota(
        db, nota_id, dados, usuario.id
    )

    if nota is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Nota não encontrada."
        )

    return nota


# Excluir nota
@router.delete(
    "/{nota_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def excluir_nota(
    nota_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):
    nota = crud_notas.excluir_nota(
        db, nota_id, usuario.id
    )

    if nota is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Nota não encontrada."
        )

    return None
