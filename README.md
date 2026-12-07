# Sistema de Anotações

Aplicação web para gerenciamento de notebooks e notas pessoais, com autenticação de usuários e operações CRUD.

O projeto foi desenvolvido com o objetivo de praticar desenvolvimento Backend e integração com uma aplicação Frontend, utilizando uma API REST.

Acesse o Sistema de Anotações pelo link:

https://sistema-anotacoes-frontend.onrender.com

## Tecnologias utilizadas

### Backend
- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic
- JWT (autenticação)
- Pytest

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router

### Infraestrutura
- Docker
- Docker Compose
- Git

## Funcionalidades

- Cadastro de usuários
- Autenticação com email e senha
- Geração e validação de tokens JWT
- Proteção de rotas autenticadas
- Criação, listagem, atualização e exclusão de notebooks
- Criação, listagem, atualização e exclusão de notas
- Associação de notas aos respectivos notebooks
- Controle de acesso aos recursos por usuário

## Estrutura do projeto

```text
sistema-anotacoes/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── crud/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   └── main.py
│   │
│   └── tests/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.tsx
│       └── main.tsx
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Como executar o projeto

### 1. Pré-requisitos

- Python
- Node.js e npm
- Docker e Docker Compose
- Git

### 2. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd sistema-anotacoes
```

### 3. Configurar as variáveis de ambiente

Crie o arquivo `.env` na raiz do projeto utilizando como referência o `.env.example`, caso esteja disponível.

Configure as credenciais do PostgreSQL e as demais variáveis exigidas pelo backend.

**Não compartilhe o arquivo `.env` nem envie credenciais para o GitHub.**

### 4. Executar o Backend

Na raiz do projeto:

```bash
docker compose up --build
```

A API ficará disponível em:

```text
http://localhost:8000
```

Documentação interativa da API:

```text
http://localhost:8000/docs
```

### 5. Executar o Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:5173
```

## Testes automatizados

O projeto utiliza Pytest para testar funcionalidades do Backend.

Para executar os testes, entre na pasta do backend e execute:

```bash
cd backend
pytest
```

Os testes existentes incluem autenticação e operações relacionadas aos notebooks.

A configuração de testes utiliza banco SQLite em memória, isolando os testes do banco PostgreSQL utilizado pela aplicação.

## Arquitetura do Backend

O backend segue uma organização em camadas:

- **Routes:** recebem as requisições HTTP e definem os endpoints.
- **Schemas:** validam os dados de entrada e saída utilizando Pydantic.
- **Models:** representam as entidades e tabelas do banco de dados.
- **CRUD:** concentra as operações de acesso e manipulação dos dados.
- **Core:** contém funcionalidades centrais, como segurança e dependências de autenticação.

## Objetivo do projeto

Este projeto faz parte do meu processo de aprendizado em Ciência da Computação, com foco em desenvolvimento Backend
