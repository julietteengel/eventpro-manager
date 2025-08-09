import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './resolvers/resolvers.js';
import { GraphQLContext } from './types/index.js';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = http.createServer(app);

// Apollo Server setup
const server = new ApolloServer<GraphQLContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

// Start the server
async function startServer(): Promise<void> {
  // Connect to MongoDB first
  await connectDB();

  await server.start();

  app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }): Promise<GraphQLContext> => ({
        // Add any context you need here
        // For example: user authentication, database connections, etc.
        token: req.headers.authorization,
      }),
    }),
  );

  const PORT: number = parseInt(process.env.PORT || '4001', 10);

  await new Promise<void>((resolve) =>
    httpServer.listen({ port: PORT }, resolve)
  );

  console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
  console.log(`📊 GraphQL Playground available at http://localhost:${PORT}/graphql`);
}

startServer().catch((error: Error) => {
  console.error('Error starting server:', error);
});
