from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.crud import crud_usuario
from app.schemas.users import UserCreate, UserUpdate, UserResponse

router = APIRouter(prefix="/usuarios", tags=["Usuários"])

@router.post(
    "/",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def criar_usuario(
    dados: UserCreate,
    db: Session = Depends(get_db)
):
    usuario = crud_usuario.criar_usuario(db, dados)
    return usuario



@router.get("/{usuario_id}", response_model=UserResponse)
def buscar_usuario(
    usuario_id: int,
    db: Session = Depends(get_db)
):
    usuario = crud_usuario.buscar_usuario_por_id(db, usuario_id)

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuário não encontrado."
        )

    return usuario


@router.get("/", response_model=list[UserResponse])
def listar_usuarios(db: Session = Depends(get_db)):
    return crud_usuario.listar_usuarios(db)


@router.put("/{usuario_id}", response_model=UserResponse)
def atualizar_usuario(
    usuario_id: int,
    dados: UserUpdate,
    db: Session = Depends(get_db)
):
    usuario = crud_usuario.atualizar_usuario(db, usuario_id, dados)

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuário não encontrado."
        )

    return usuario


@router.delete("/{usuario_id}", status_code=status.HTTP_204_NO_CONTENT)
def excluir_usuario(
    usuario_id: int,
    db: Session = Depends(get_db)
):
    usuario = crud_usuario.excluir_usuario(db, usuario_id)

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Usuário não encontrado."
        )

    return None
