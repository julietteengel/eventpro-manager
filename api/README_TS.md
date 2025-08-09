# GraphQL Node.js Project with TypeScript

Um projeto GraphQL moderno usando Node.js, Express, Apollo Server e TypeScript com tipagem forte.

## 🚀 Funcionalidades

- **GraphQL API** com Apollo Server
- **TypeScript** com tipagem forte e type safety
- **MongoDB** com Mongoose
- **CRUD Operations** para usuários
- **Real-time Subscriptions** (configurado para expansão futura)
- **Hot Reload** durante desenvolvimento
- **Seed Data** para dados iniciais

## 📁 Estrutura do Projeto

```
api/
├── src/
│   ├── config/
│   │   └── database.ts         # Configuração do MongoDB
│   ├── models/
│   │   └── User.ts            # Modelo de usuário com tipos
│   ├── resolvers/
│   │   └── resolvers.ts       # Resolvers GraphQL tipados
│   ├── schema/
│   │   └── typeDefs.ts        # Schema GraphQL com gql tag
│   ├── scripts/
│   │   └── seedData.ts        # Script para popular o banco
│   ├── types/
│   │   └── index.ts           # Definições de tipos TypeScript
│   └── server.ts              # Servidor principal
├── dist/                      # Arquivos compilados
├── .env.example              # Variáveis de ambiente exemplo
├── tsconfig.json             # Configuração TypeScript
└── package.json
```

## 🛠️ Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
MONGODB_URI=mongodb://localhost:27017/graphql-users
PORT=4001
NODE_ENV=development
```

### 3. Popular o banco de dados (opcional)

```bash
npm run seed
```

## 📝 Scripts Disponíveis

- `npm run build` - Compila o TypeScript para JavaScript
- `npm start` - Executa o servidor em produção (arquivos compilados)
- `npm run dev` - Executa em modo desenvolvimento com ts-node
- `npm run dev:watch` - Executa com hot reload (nodemon + ts-node)
- `npm run seed` - Popula o banco com dados de exemplo

## 🔧 Tecnologias

- **Node.js** & **Express** - Backend framework
- **TypeScript** - Tipagem estática
- **Apollo Server** - Servidor GraphQL
- **GraphQL** - Query language
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB

## 📊 Schema GraphQL

### Tipos

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  age: Int!
  Posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String!
}
```

### Queries

```graphql
# Buscar todos os usuários
query {
  users {
    id
    name
    email
    age
  }
}

# Buscar usuário por ID
query {
  user(id: "USER_ID") {
    id
    name
    email
    age
  }
}
```

### Mutations

```graphql
# Criar usuário
mutation {
  createUser(input: {
    name: "João Silva"
    email: "joao@example.com"
    age: 30
  }) {
    id
    name
    email
  }
}

# Atualizar usuário
mutation {
  updateUser(id: "USER_ID", input: {
    name: "João Santos"
    age: 31
  }) {
    id
    name
    email
    age
  }
}

# Deletar usuário
mutation {
  deleteUser(id: "USER_ID")
}
```

## 🎯 Melhorias da Conversão TypeScript

### ✅ O que foi implementado:

1. **Tipagem Forte**: Todos os arquivos convertidos para TypeScript
2. **Type Safety**: Interfaces para User, Post, Inputs e Context
3. **GraphQL com gql tag**: Removidas as strings template, agora usando `gql` do graphql-tag
4. **Resolvers Tipados**: Parâmetros e retornos com tipos específicos
5. **Modelo Mongoose Tipado**: Interface para documento com timestamps
6. **Configuração Completa**: tsconfig.json otimizado para ES modules

### 🔄 Arquivos Convertidos:

- `server.js` → `server.ts`
- `models/User.js` → `models/User.ts`
- `resolvers/resolvers.js` → `resolvers/resolvers.ts`
- `schema/typeDefs.js` → `schema/typeDefs.ts`
- `config/database.js` → `config/database.ts`
- `scripts/seedData.js` → `scripts/seedData.ts`

### 📦 Novas Dependências:

- `typescript` - Compilador TypeScript
- `ts-node` - Execução direta de TypeScript
- `@types/node`, `@types/express`, `@types/cors` - Definições de tipos
- `graphql-tag` - Para usar gql template tags

## 🚀 Como Executar

1. **Desenvolvimento com hot reload:**
   ```bash
   npm run dev:watch
   ```

2. **Desenvolvimento simples:**
   ```bash
   npm run dev
   ```

3. **Produção:**
   ```bash
   npm run build
   npm start
   ```

O servidor estará disponível em `http://localhost:4001/graphql`

## 🎉 Benefícios da Conversão

- **Type Safety**: Erros de tipo capturados em tempo de compilação
- **IntelliSense**: Melhor autocomplete e documentação no VS Code
- **Refatoração Segura**: Mudanças de código mais confiáveis
- **Documentação**: Tipos servem como documentação do código
- **Escalabilidade**: Melhor manutenibilidade em projetos grandes
