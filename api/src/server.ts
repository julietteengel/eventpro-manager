import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import express from 'express';
import http from 'http';
import corsMiddleware from './config/cors.js';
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
  // Try to connect to MongoDB, but continue if it fails (for weather API testing)
  try {
    await connectDB();
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.log('⚠️  MongoDB connection failed, continuing without database');
    console.log('   Weather API will still work, but user/product queries will fail');
  }

  await server.start();

  // Aplica o CORS globalmente antes de qualquer rota
  app.use(corsMiddleware);

  app.use(
    '/graphql',
    express.json(),
    expressMiddleware(server, {
      context: async ({ req }): Promise<GraphQLContext> => ({
        // Add any context you need aqui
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
