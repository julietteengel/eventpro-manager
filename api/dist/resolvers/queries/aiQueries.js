import { getAIService } from '../../services/AIService.js';
import { Event } from '../../models/Event.js';
export const aiQueries = {
    /**
     * Aplica um prompt de IA a um evento para gerar parâmetros de precificação dinâmica.
     */
    askAI: async (_, args) => {
        try {
            const aiService = getAIService();
            const response = await aiService.askQuestion(args.question, {
                temperature: args.temperature,
                maxTokens: args.maxTokens
            });
            return {
                content: response.content,
                usage: response.usage,
                finishReason: response.finishReason
            };
        }
        catch (error) {
            throw new Error(`Erro no askAI: ${error.message}`);
        }
    },
    askAIWithContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const response = await aiService.askWithContext(args.contextId, args.question, {
                temperature: args.temperature,
                maxTokens: args.maxTokens
            });
            return {
                content: response.content,
                usage: response.usage,
                finishReason: response.finishReason
            };
        }
        catch (error) {
            throw new Error(`Erro no askAIWithContext: ${error.message}`);
        }
    },
    analyzeText: async (_, args) => {
        try {
            const aiService = getAIService();
            const instructions = args.analysisType === 'product'
                ? 'Analise este texto sobre um produto e extraia informações estruturadas'
                : 'Analise o texto e extraia informações sobre sentimento, categoria e palavras-chave';
            const analysis = await aiService.analyzeText(args.text, instructions);
            return {
                analysis: JSON.stringify(analysis),
                analysisType: args.analysisType || "general"
            };
        }
        catch (error) {
            throw new Error(`Erro no analyzeText: ${error.message}`);
        }
    },
    summarizeText: async (_, args) => {
        try {
            const aiService = getAIService();
            const summary = await aiService.summarizeText(args.text, args.maxLength);
            return {
                summary,
                originalLength: args.text.length,
                summaryLength: summary.length
            };
        }
        catch (error) {
            throw new Error(`Erro no summarizeText: ${error.message}`);
        }
    },
    classifyText: async (_, args) => {
        try {
            const aiService = getAIService();
            const result = await aiService.classifyText(args.text, args.categories, args.includeConfidence || false);
            if (typeof result === 'string') {
                return {
                    category: result,
                    confidence: null
                };
            }
            else {
                return {
                    category: result.category,
                    confidence: result.confidence
                };
            }
        }
        catch (error) {
            throw new Error(`Erro no classifyText: ${error.message}`);
        }
    },
    getAIContext: async (_, args) => {
        try {
            const aiService = getAIService();
            const context = aiService.getContext(args.contextId);
            if (!context) {
                throw new Error(`Contexto '${args.contextId}' não encontrado`);
            }
            return {
                contextId: args.contextId,
                messageCount: context.messages.length,
                messages: context.messages.map(msg => ({
                    role: msg.role,
                    content: msg.content,
                    timestamp: msg.timestamp?.toISOString()
                })),
                systemPrompt: context.systemPrompt,
                metadata: context.metadata ? JSON.stringify(context.metadata) : null
            };
        }
        catch (error) {
            throw new Error(`Erro no getAIContext: ${error.message}`);
        }
    },
    listAIContexts: async () => {
        try {
            const aiService = getAIService();
            const contextIds = aiService.listContexts();
            const stats = aiService.getContextStats();
            return contextIds.map(contextId => ({
                contextId,
                messageCount: stats[contextId]?.messageCount || 0,
                lastActivity: stats[contextId]?.lastActivity?.toISOString() || null,
                hasSystemPrompt: stats[contextId]?.hasSystemPrompt || false,
                metadata: stats[contextId]?.metadata ? JSON.stringify(stats[contextId].metadata) : null
            }));
        }
        catch (error) {
            throw new Error(`Erro no listAIContexts: ${error.message}`);
        }
    },
    async getEventDynamicPricing(_, { eventId, aiPrompt }, context) {
        try {
            const event = await Event.findById(eventId);
            if (!event) {
                throw new Error('Evento não encontrado.');
            }
            // Trata o aiPrompt e atribui ao structuredDescription do evento
            event.structuredDescription = aiPrompt;
            const eventDataForAI = `
          Nome do Evento: ${event.name}
          Descrição: ${event.description}
          Descrição Estruturada: ${event.structuredDescription ?? 'N/A'}
          Data: ${event.date}
          Local: ${event.location}
          Capacidade: ${event.capacity}
          Ingressos Vendidos: ${event.ticketsSold}
          Preço Base: ${event.basePrice}
          Preço Máximo: ${event.maxPrice ?? 'N/A'}
          Preço Mínimo: ${event.minPrice ?? 'N/A'}
        `;
            const finalPrompt = `
          Com base nos seguintes dados do evento:
          ---
          ${eventDataForAI}
          ---
          Siga estas instruções:
          ${aiPrompt}
        `;
            const aiService = getAIService();
            const aiResult = await aiService.askQuestion(finalPrompt);
            return aiResult.content;
        }
        catch (error) {
            console.error('Erro ao gerar precificação dinâmica:', error);
            throw new Error('Não foi possível gerar a precificação dinâmica.');
        }
    },
};
//# sourceMappingURL=aiQueries.js.map