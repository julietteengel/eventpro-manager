import { getAIService } from '../../services/AIService.js';
export const aiMutations = {
    createAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const context = await aiService.createContext(args.contextId, args.systemPrompt, args.metadata ? JSON.parse(args.metadata) : undefined);
            return {
                contextId: args.contextId,
                messageCount: context.messages.length,
                systemPrompt: context.systemPrompt,
                metadata: context.metadata ? JSON.stringify(context.metadata) : null,
                created: true,
                removed: false,
                cleared: false,
                messageAdded: false,
                exported: false,
                imported: false
            };
        }
        catch (error) {
            throw new Error(`Erro no createAIContext: ${error.message}`);
        }
    },
    removeAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const result = aiService.removeContext(args.contextId);
            return {
                contextId: args.contextId,
                messageCount: 0,
                systemPrompt: null,
                metadata: null,
                created: false,
                removed: result,
                cleared: false,
                messageAdded: false,
                exported: false,
                imported: false
            };
        }
        catch (error) {
            throw new Error(`Erro no removeAIContext: ${error.message}`);
        }
    },
    clearAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            aiService.clearContext(args.contextId);
            const context = aiService.getContext(args.contextId);
            return {
                contextId: args.contextId,
                messageCount: context?.messages.length || 0,
                systemPrompt: context?.systemPrompt || null,
                metadata: context?.metadata ? JSON.stringify(context.metadata) : null,
                created: false,
                removed: false,
                cleared: true,
                messageAdded: false,
                exported: false,
                imported: false
            };
        }
        catch (error) {
            throw new Error(`Erro no clearAIContext: ${error.message}`);
        }
    },
    addMessageToContext: async (_, args) => {
        try {
            const aiService = getAIService();
            aiService.updateContext(args.contextId, {
                role: args.role,
                content: args.content,
                timestamp: new Date()
            });
            const context = aiService.getContext(args.contextId);
            return {
                contextId: args.contextId,
                messageCount: context?.messages.length || 0,
                systemPrompt: context?.systemPrompt || null,
                metadata: context?.metadata ? JSON.stringify(context.metadata) : null,
                created: false,
                removed: false,
                cleared: false,
                messageAdded: true,
                exported: false,
                imported: false
            };
        }
        catch (error) {
            throw new Error(`Erro no addMessageToContext: ${error.message}`);
        }
    },
    exportAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const exportData = aiService.exportContext(args.contextId);
            return {
                contextId: args.contextId,
                exportData: JSON.stringify(exportData),
                exported: true
            };
        }
        catch (error) {
            throw new Error(`Erro no exportAIContext: ${error.message}`);
        }
    },
    importAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const contextData = JSON.parse(args.exportData);
            aiService.importContext(args.contextId, contextData);
            const context = aiService.getContext(args.contextId);
            return {
                contextId: args.contextId,
                messageCount: context?.messages.length || 0,
                systemPrompt: context?.systemPrompt || null,
                metadata: context?.metadata ? JSON.stringify(context.metadata) : null,
                created: false,
                removed: false,
                cleared: false,
                messageAdded: false,
                exported: false,
                imported: true
            };
        }
        catch (error) {
            throw new Error(`Erro no importAIContext: ${error.message}`);
        }
    },
    processCustomerFeedback: async (_, args) => {
        try {
            const aiService = getAIService();
            const analysisPrompt = `Analise o seguinte feedback de cliente e forneça insights sobre sentimento, categorias de problema e sugestões de melhoria: ${args.feedback}`;
            const analysis = await aiService.analyzeText(args.feedback, analysisPrompt);
            // Se um contexto foi fornecido, adiciona a análise ao contexto
            if (args.contextId) {
                aiService.updateContext(args.contextId, {
                    role: 'user',
                    content: args.feedback,
                    timestamp: new Date()
                });
                aiService.updateContext(args.contextId, {
                    role: 'assistant',
                    content: JSON.stringify(analysis),
                    timestamp: new Date()
                });
            }
            return {
                originalFeedback: args.feedback,
                analysis: JSON.stringify(analysis),
                contextId: args.contextId || null,
                processed: true
            };
        }
        catch (error) {
            throw new Error(`Erro no processCustomerFeedback: ${error.message}`);
        }
    },
    generateProductDescription: async (_, args) => {
        try {
            const aiService = getAIService();
            const prompt = `Gere uma descrição de produto atrativa para "${args.productName}".
      Características: ${args.features.join(', ')}
      ${args.targetAudience ? `Público-alvo: ${args.targetAudience}` : ''}
      ${args.tone ? `Tom: ${args.tone}` : 'Tom: profissional e envolvente'}
      
      A descrição deve ser persuasiva, destacar os benefícios e ser adequada para um e-commerce.`;
            const response = await aiService.askQuestion(prompt, {
                maxTokens: 500,
                temperature: 0.8
            });
            return {
                productName: args.productName,
                description: response.content,
                generated: true
            };
        }
        catch (error) {
            throw new Error(`Erro no generateProductDescription: ${error.message}`);
        }
    }
};
//# sourceMappingURL=aiMutations.js.map