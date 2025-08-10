import { google } from '@ai-sdk/google';
import { generateText, streamText } from 'ai';
export class AIService {
    constructor(config) {
        this.contexts = new Map();
        this.config = {
            model: 'gemini-1.5-pro',
            temperature: 0.7,
            ...config
        };
        this.model = google(this.config.model);
    }
    /**
     * Cria um novo contexto de conversa
     */
    createContext(contextId, systemPrompt, metadata) {
        const context = {
            messages: [],
            systemPrompt,
            metadata
        };
        if (systemPrompt) {
            context.messages.push({
                role: 'system',
                content: systemPrompt,
                timestamp: new Date()
            });
        }
        this.contexts.set(contextId, context);
        return context;
    }
    /**
     * Obtém um contexto existente
     */
    getContext(contextId) {
        return this.contexts.get(contextId) || null;
    }
    /**
     * Atualiza o contexto com uma nova mensagem
     */
    updateContext(contextId, message) {
        const context = this.contexts.get(contextId);
        if (context) {
            context.messages.push({
                ...message,
                timestamp: message.timestamp || new Date()
            });
        }
    }
    /**
     * Remove um contexto
     */
    removeContext(contextId) {
        return this.contexts.delete(contextId);
    }
    /**
     * Lista todos os contextos ativos
     */
    listContexts() {
        return Array.from(this.contexts.keys());
    }
    /**
     * Limpa o histórico de mensagens de um contexto mantendo o prompt do sistema
     */
    clearContext(contextId) {
        const context = this.contexts.get(contextId);
        if (context) {
            const systemMessages = context.messages.filter(msg => msg.role === 'system');
            context.messages = systemMessages;
        }
    }
    /**
     * Faz uma pergunta simples sem contexto
     */
    async askQuestion(question, options = {}) {
        try {
            const { temperature = this.config.temperature } = options;
            const result = await generateText({
                model: this.model,
                prompt: question,
                temperature
            });
            return {
                content: result.text,
                usage: result.usage ? {
                    promptTokens: result.usage.promptTokens || 0,
                    completionTokens: result.usage.completionTokens || 0,
                    totalTokens: result.usage.totalTokens || 0
                } : undefined,
                finishReason: result.finishReason
            };
        }
        catch (error) {
            throw new Error(`Erro ao fazer pergunta: ${error.message}`);
        }
    }
    /**
     * Faz uma pergunta com contexto de conversa
     */
    async askWithContext(contextId, question, options = {}) {
        try {
            const context = this.contexts.get(contextId);
            if (!context) {
                throw new Error(`Contexto '${contextId}' não encontrado`);
            }
            // Adiciona a pergunta do usuário ao contexto
            this.updateContext(contextId, {
                role: 'user',
                content: question
            });
            const { temperature = this.config.temperature, maxTokens = this.config.maxTokens } = options;
            // Prepara as mensagens para o modelo
            const messages = context.messages.map(msg => ({
                role: msg.role,
                content: msg.content
            }));
            const result = await generateText({
                model: this.model,
                messages,
                temperature
            });
            const response = {
                content: result.text,
                usage: result.usage ? {
                    promptTokens: result.usage.promptTokens || 0,
                    completionTokens: result.usage.completionTokens || 0,
                    totalTokens: result.usage.totalTokens || 0
                } : undefined,
                finishReason: result.finishReason
            };
            // Adiciona a resposta ao contexto
            this.updateContext(contextId, {
                role: 'assistant',
                content: response.content
            });
            return response;
        }
        catch (error) {
            throw new Error(`Erro ao fazer pergunta com contexto: ${error.message}`);
        }
    }
    /**
     * Gera uma resposta em streaming
     */
    async askWithStreaming(question, contextId, options = {}) {
        try {
            const { temperature = this.config.temperature } = options;
            let messages;
            if (contextId) {
                const context = this.contexts.get(contextId);
                if (!context) {
                    throw new Error(`Contexto '${contextId}' não encontrado`);
                }
                this.updateContext(contextId, {
                    role: 'user',
                    content: question
                });
                messages = context.messages.map(msg => ({
                    role: msg.role,
                    content: msg.content
                }));
            }
            else {
                messages = [{ role: 'user', content: question }];
            }
            const result = await streamText({
                model: this.model,
                messages,
                temperature
            });
            return result;
        }
        catch (error) {
            throw new Error(`Erro ao gerar streaming: ${error.message}`);
        }
    }
    /**
     * Analisa texto e retorna informações estruturadas básicas
     */
    async analyzeText(text, instructions) {
        try {
            const prompt = instructions
                ? `${instructions}\n\nTexto para analisar: ${text}\n\nResponda em formato JSON com as chaves: sentiment (positive/negative/neutral), category, keywords (array), summary.`
                : `Analise o seguinte texto e extraia informações estruturadas:\n\n${text}\n\nResponda em formato JSON com as chaves: sentiment (positive/negative/neutral), category, keywords (array), summary.`;
            const result = await generateText({
                model: this.model,
                prompt,
                temperature: 0.1 // Baixa temperatura para análise precisa
            });
            try {
                // Tenta parsear como JSON, se falhar retorna resultado básico
                const parsed = JSON.parse(result.text);
                return {
                    sentiment: parsed.sentiment || 'neutral',
                    category: parsed.category || 'unknown',
                    keywords: Array.isArray(parsed.keywords) ? parsed.keywords : [],
                    summary: parsed.summary || result.text.substring(0, 200),
                    confidence: parsed.confidence || 0.5
                };
            }
            catch {
                // Se não conseguir parsear, retorna análise básica
                return {
                    sentiment: 'neutral',
                    category: 'text',
                    keywords: [],
                    summary: result.text.substring(0, 200),
                    confidence: 0.3
                };
            }
        }
        catch (error) {
            throw new Error(`Erro ao analisar texto: ${error.message}`);
        }
    }
    /**
     * Gera resumo de um texto
     */
    async summarizeText(text, maxLength) {
        try {
            const lengthInstruction = maxLength
                ? ` em no máximo ${maxLength} palavras`
                : '';
            const result = await generateText({
                model: this.model,
                prompt: `Resuma o seguinte texto${lengthInstruction}:\n\n${text}`,
                temperature: 0.3
            });
            return result.text;
        }
        catch (error) {
            throw new Error(`Erro ao resumir texto: ${error.message}`);
        }
    }
    /**
     * Classifica texto em categorias
     */
    async classifyText(text, categories, includeConfidence = false) {
        try {
            const categoriesString = categories.join(', ');
            const confidenceInstruction = includeConfidence
                ? ' Inclua também um nível de confiança de 0 a 1 em formato JSON com as chaves "category" e "confidence".'
                : '';
            const prompt = `Classifique o seguinte texto em uma das categorias: ${categoriesString}.${confidenceInstruction}\n\nTexto: ${text}`;
            if (includeConfidence) {
                const result = await generateText({
                    model: this.model,
                    prompt,
                    temperature: 0.1
                });
                try {
                    const parsed = JSON.parse(result.text);
                    return {
                        category: parsed.category || categories[0],
                        confidence: parsed.confidence || 0.5
                    };
                }
                catch {
                    // Se não conseguir parsear, retorna primeira categoria com confiança baixa
                    return {
                        category: categories[0],
                        confidence: 0.3
                    };
                }
            }
            else {
                const result = await generateText({
                    model: this.model,
                    prompt,
                    temperature: 0.1
                });
                return result.text.trim();
            }
        }
        catch (error) {
            throw new Error(`Erro ao classificar texto: ${error.message}`);
        }
    }
    /**
     * Obtém estatísticas de uso dos contextos
     */
    getContextStats() {
        const stats = {};
        for (const [contextId, context] of this.contexts.entries()) {
            stats[contextId] = {
                messageCount: context.messages.length,
                lastActivity: context.messages[context.messages.length - 1]?.timestamp,
                hasSystemPrompt: !!context.systemPrompt,
                metadata: context.metadata
            };
        }
        return stats;
    }
    /**
     * Exporta um contexto para backup
     */
    exportContext(contextId) {
        const context = this.contexts.get(contextId);
        return context ? JSON.parse(JSON.stringify(context)) : null;
    }
    /**
     * Importa um contexto de backup
     */
    importContext(contextId, context) {
        this.contexts.set(contextId, {
            ...context,
            messages: context.messages.map(msg => ({
                ...msg,
                timestamp: msg.timestamp ? new Date(msg.timestamp) : new Date()
            }))
        });
    }
}
// Instância singleton para uso global
let aiServiceInstance = null;
export const createAIService = (config) => {
    aiServiceInstance = new AIService(config);
    return aiServiceInstance;
};
export const getAIService = () => {
    if (!aiServiceInstance) {
        throw new Error('Serviço de IA não foi inicializado. Chame createAIService primeiro.');
    }
    return aiServiceInstance;
};
export const useAskAI = (question, contextId, options) => {
    if (!aiServiceInstance) {
        throw new Error('Serviço de IA não foi inicializado. Chame createAIService primeiro.');
    }
    return aiServiceInstance.askWithContext(contextId || '', question, options);
};
export default AIService;
//# sourceMappingURL=AIService.js.map