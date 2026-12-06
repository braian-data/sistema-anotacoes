
from pydantic import BaseModel, EmailStr, ConfigDict, Field, field_validator


# Dados para criação de nota
class NotasCreate(BaseModel):
    titulo: str = Field(min_length=3, max_length=150)
    conteudo: str = Field(default="", max_length=500)

    @field_validator("titulo")
    @classmethod
    def validar_titulo(cls, valor):
        if isinstance(valor, str):
            valor = valor.strip()

            if not valor:
                raise ValueError("O título não pode ficar vazio.")

        return valor


# Dados para atualização de nota
class NotasUpdate(BaseModel):
    titulo: str | None = Field(default=None, min_length=3, max_length=150)
    conteudo: str | None = Field(default=None, max_length=500)

    @field_validator("titulo")
    @classmethod
    def validar_titulo(cls, valor):
        if isinstance(valor, str):
            valor = valor.strip()

            if not valor:
                raise ValueError("O título não pode ficar vazio.")

        return valor


# Dados devolvidos pela API
class NotasResponse(BaseModel):
    id: int
    titulo: str
    conteudo: str

    model_config = ConfigDict(from_attributes=True)
