# Aerocode - Sistema de Gestão Aeroespacial

## Descrição

O Aerocode é um sistema completo de gestão aeroespacial desenvolvido para facilitar o controle e monitoramento de aeronaves, peças, etapas de produção, funcionários, testes e relatórios. O projeto é dividido em duas partes principais: um backend robusto em Node.js com Prisma e um frontend moderno em React com TypeScript.

## Funcionalidades

- **Gestão de Aeronaves**: Cadastro e controle de aeronaves com informações de série, modelo e fabricante.
- **Controle de Peças**: Gerenciamento de peças associadas às aeronaves, incluindo código, nome e descrição.
- **Etapas de Produção**: Definição e sequenciamento de etapas no processo de fabricação.
- **Gestão de Funcionários**: Cadastro de funcionários com informações de cargo e data de contratação.
- **Testes e Relatórios**: Sistema para execução e registro de testes, com geração de relatórios.
- **Autenticação de Usuários**: Sistema de login e controle de permissões baseado em roles.
- **Interface Web Intuitiva**: Frontend responsivo para fácil navegação e operação.

## Tecnologias Utilizadas

### Backend
- **Node.js** com **Express.js**
- **Prisma ORM** para interação com banco de dados
- **MySQL** como banco de dados
- **TypeScript** para tipagem forte
- **bcryptjs** para hash de senhas
- **CORS** para controle de acesso

### Frontend
- **React** com **TypeScript**
- **React Router** para navegação
- **React Testing Library** para testes
- **Create React App** como base do projeto

## Estrutura do Projeto

```
aerocode/
├── backend/          # API REST em Node.js
│   ├── prisma/       # Schema do banco de dados
│   └── src/          # Código fonte do backend
├── aerocode-spa/     # Aplicação React
│   ├── public/       # Arquivos estáticos
│   └── src/          # Código fonte do frontend
│       ├── components/  # Componentes React
│       ├── contexts/    # Contextos para estado global
│       ├── enums/       # Enumerações TypeScript
│       ├── models/      # Modelos de dados
│       └── pages/       # Páginas da aplicação
└── README.md         # Este arquivo
```

## Pré-requisitos

- Node.js (versão 16 ou superior)
- MySQL (local ou servidor remoto)
- npm ou yarn

## Instalação e Configuração

### 1. Clonagem do Repositório

```bash
git clone <url-do-repositorio>
cd aerocode
```

### 2. Configuração do Banco de Dados

Execute o script SQL `BancoScript.sql` no MySQL para criar o banco de dados e tabelas:

```bash
mysql -u root -p < BancoScript.sql
```

Este script criará:
- Banco de dados `aerocode_db`
- Todas as tabelas necessárias (Aircraft, Part, Step, Employee, Test, User)
- Dados iniciais de exemplo

### 3. Configuração do Backend

```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend` com a URL do banco de dados:

```
DATABASE_URL="mysql://usuario:senha@localhost:3306/aerocode_db"
```

Gere o cliente Prisma e execute as migrações:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 4. Configuração do Frontend

```bash
cd ../aerocode-spa
npm install
```

### 5. Execução do Projeto

#### Backend
```bash
cd backend
npm run dev
```

O backend estará rodando em `http://localhost:4000` (ou conforme configurado).

#### Frontend
```bash
cd aerocode-spa
npm start
```

O frontend estará disponível em `http://localhost:3000`.

## Uso

1. Acesse o frontend em `http://localhost:3000`
2. Faça login com suas credenciais
3. Navegue pelas seções: Dashboard, Aeronaves, Peças, Etapas, Funcionários, Testes, Relatórios

## Desenvolvimento

### Scripts Disponíveis

#### Backend
- `npm run dev`: Inicia o servidor em modo desenvolvimento
- `npm run build`: Compila o TypeScript
- `npm start`: Executa a versão compilada
- `npm run prisma:generate`: Gera o cliente Prisma
- `npm run prisma:migrate:dev`: Executa migrações de desenvolvimento

#### Frontend
- `npm start`: Inicia o servidor de desenvolvimento
- `npm run build`: Cria build de produção
- `npm test`: Executa os testes
- `npm run eject`: Eject do Create React App (irreversível)

## Banco de Dados

O sistema utiliza MySQL com as seguintes tabelas principais:

- **Aircraft**: Aeronaves
- **Part**: Peças
- **Step**: Etapas de produção
- **Employee**: Funcionários
- **Test**: Testes
- **User**: Usuários do sistema


