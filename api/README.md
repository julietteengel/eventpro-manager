# GraphQL Node.js Project - User Management with MongoDB

A complete GraphQL API built with Node.js, Apollo Server, Express, and MongoDB for user management.

## Features

- ✅ GraphQL API with Apollo Server
- ✅ Express.js integration
- ✅ MongoDB integration with Mongoose
- ✅ CORS support
- ✅ Hot reload with nodemon
- ✅ User management (CRUD operations)
- ✅ Data validation and error handling
- ✅ Environment variables support

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Getting Started

### 1. Install dependencies:
```bash
npm install
```

### 2. Setup MongoDB:

**Option A: Local MongoDB**
- Install MongoDB locally
- Make sure MongoDB is running on port 27017

**Option B: MongoDB Atlas (Cloud)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a cluster and get your connection string
- Update the `MONGODB_URI` in `.env` file

### 3. Configure Environment Variables:
The `.env` file is already created with default values:
```env
MONGODB_URI=mongodb://localhost:27017/graphql-users
PORT=4000
NODE_ENV=development
```

### 4. Seed the database with initial data:
```bash
npm run seed
```

### 5. Start the development server:
```bash
npm run dev
```

### 6. Start the production server:
```bash
npm start
```

The GraphQL server will be available at:
- **GraphQL endpoint**: http://localhost:4000/graphql
- **GraphQL Playground**: http://localhost:4000/graphql

## API Documentation

### Queries

#### Get all users
```graphql
query {
  users {
    id
    name
    email
    age
  }
}
```

#### Get a specific user
```graphql
query {
  user(id: "1") {
    id
    name
    email
    age
  }
}
```

### Mutations

#### Create a new user
```graphql
mutation {
  createUser(input: {
    name: "Alice Johnson"
    email: "alice@example.com"
    age: 28
  }) {
    id
    name
    email
    age
  }
}
```

#### Update a user
```graphql
mutation {
  updateUser(id: "1", input: {
    name: "John Updated"
    age: 31
  }) {
    id
    name
    email
    age
  }
}
```

#### Delete a user
```graphql
mutation {
  deleteUser(id: "1")
}
```

## Project Structure

```
src/
├── server.js           # Main server file
├── schema/
│   └── typeDefs.js     # GraphQL schema definitions
└── resolvers/
    └── resolvers.js    # GraphQL resolvers
```

## Technologies Used

- **Apollo Server**: GraphQL server implementation
- **Express.js**: Web framework for Node.js
- **GraphQL**: Query language for APIs
- **CORS**: Cross-Origin Resource Sharing support
- **Nodemon**: Development tool for auto-restarting

## Next Steps

- Add database integration (MongoDB, PostgreSQL, etc.)
- Implement authentication and authorization
- Add input validation
- Add error handling and logging
- Write tests
