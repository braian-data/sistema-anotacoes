from pydantic import BaseModel, EmailStr, ConfigDict, Field, field_validator


# Dados para criação de usuário
class UserCreate(BaseModel):
    username:   str = Field(min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)

    @field_validator("username")
    @classmethod
    def validar_username(cls, valor):
        valor = valor.strip()

        if not valor:
            raise ValueError("O username não pode ficar vazio.")

        return valor


# Dados para atualização de usuário
class UserUpdate(BaseModel):
    username: str | None = Field(default=None, min_length=3, max_length=50)
    email: EmailStr | None = None
    password: str | None = Field(default=None, min_length=8, max_length=128)

    @field_validator("username")
    @classmethod
    def validar_username(cls, valor):
        if valor is not None:
            valor = valor.strip()

            if not valor:
                raise ValueError("O username não pode ficar vazio.")

        return valor


# Dados devolvidos pela API
class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr

    model_config = ConfigDict(from_attributes=True)
