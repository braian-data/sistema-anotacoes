
from pydantic import BaseModel, ConfigDict, Field, field_validator


# Criação de notebook
class NotebookCreate(BaseModel):
    titulo: str = Field(min_length=3, max_length=100)

    @field_validator("titulo")
    @classmethod
    def validar_titulo(cls, valor):
        if isinstance(valor, str):
            valor = valor.strip()

            if not valor:
                raise ValueError("O título não pode ficar vazio.")

        return valor


# Atualização de notebook
class NotebookUpdate(BaseModel):
    titulo: str | None = Field(default=None, min_length=3, max_length=100)

    @field_validator("titulo")
    @classmethod
    def validar_titulo(cls, valor):
        if isinstance(valor, str):
            valor = valor.strip()

            if not valor:
                raise ValueError("O título não pode ficar vazio.")

        return valor


# Resposta da API
class NotebookResponse(BaseModel):
    id: int
    titulo: str

    model_config = ConfigDict(from_attributes=True)
