# Sistema de Anotações

>  **Em desenvolvimento.** Este README será atualizado conforme o projeto evolui.

Aplicação fullstack de anotações, construída para praticar arquitetura de backend e infraestrutura com contêineres.

## Stack planejada

- **Backend:** FastAPI + SQLAlchemy + Alembic
- **Banco:** PostgreSQL
- **Frontend:** React (JavaScript), HTML, CSS
- **Infra:** Docker e Docker Compose

## Status

- [x] Backend em contêiner com FastAPI
- [x] Conexão com PostgreSQL via SQLAlchemy (`/health`)
- [x] Modelos e migrações
- [ ] Autenticação
- [ ] CRUD de anotações
- [ ] Frontend em React

## Como rodar

1. Crie um `.env` na raiz com base no `.env.example`
2. `docker compose up --build`
3. Acesse `http://localhost:8000/health`
