import { gql } from 'graphql-tag';

export const aiTypeDefs = gql`
  # AI Service Types
  type AIResponse {
    content: String!
    usage: TokenUsage
    finishReason: String
  }

  type TokenUsage {
    promptTokens: Int!
    completionTokens: Int!
    totalTokens: Int!
  }

  type TextAnalysis {
    analysis: String!
    analysisType: String!
  }

  type TextSummary {
    summary: String!
    originalLength: Int!
    summaryLength: Int!
  }

  type TextClassification {
    category: String!
    confidence: Float
  }

  type AIContextInfo {
    contextId: String!
    messageCount: Int!
    messages: [AIMessage!]!
    systemPrompt: String
    metadata: String
  }

  type AIMessage {
    role: String!
    content: String!
    timestamp: String
  }

  type AIContextStats {
    contextId: String!
    messageCount: Int!
    lastActivity: String
    hasSystemPrompt: Boolean!
    metadata: String
  }

  type AIContextResult {
    contextId: String!
    messageCount: Int!
    systemPrompt: String
    metadata: String
    created: Boolean
    removed: Boolean
    cleared: Boolean
    messageAdded: Boolean
    exported: Boolean
    imported: Boolean
  }

  type FeedbackProcessing {
    originalFeedback: String!
    analysis: String!
    contextId: String!
    processed: Boolean!
  }

  type ProductDescriptionGeneration {
    productName: String!
    description: String!
    generated: Boolean!
  }

  type AIContextExport {
    contextId: String!
    exportData: String!
    exported: Boolean!
  }

  extend type Query {
    # AI Service Queries
    askAI(question: String!, temperature: Float, maxTokens: Int): AIResponse!
    askAIWithContext(contextId: String!, question: String!, temperature: Float, maxTokens: Int): AIResponse!
    analyzeText(text: String!, analysisType: String): TextAnalysis!
    summarizeText(text: String!, maxLength: Int): TextSummary!
    classifyText(text: String!, categories: [String!]!, includeConfidence: Boolean): TextClassification!
    getAIContext(contextId: String!): AIContextInfo!
    listAIContexts: [AIContextStats!]!
    getProductDynamicPricing(productId: String!, aiPrompt: String!): String!
  }

  extend type Mutation {
    # AI Service Mutations
    createAIContext(contextId: String!, systemPrompt: String, metadata: String): AIContextResult!
    removeAIContext(contextId: String!): AIContextResult!
    clearAIContext(contextId: String!): AIContextResult!
    addMessageToContext(contextId: String!, role: String!, content: String!): AIContextResult!
    exportAIContext(contextId: String!): AIContextExport!
    importAIContext(contextId: String!, exportData: String!): AIContextResult!
    processCustomerFeedback(feedback: String!, contextId: String): FeedbackProcessing!
    generateProductDescription(productName: String!, features: [String!]!, targetAudience: String, tone: String): ProductDescriptionGeneration!
    setProductDynamicPricing(productId: String!, aiPrompt: String!): String!
  }
`;
