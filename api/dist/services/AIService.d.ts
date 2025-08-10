import { IAIService, IAIServiceConfig, IChatMessage, IAIContext, IQuestionOptions, IAIResponse, IContextStats, ITextAnalysisResult, ITextClassificationResult } from '../interfaces/IAIService.js';
export declare class AIService implements IAIService {
    private model;
    private config;
    private contexts;
    constructor(config?: IAIServiceConfig);
    /**
     * Cria um novo contexto de conversa
     */
    createContext(contextId: string, systemPrompt?: string, metadata?: Record<string, any>): IAIContext;
    /**
     * Obtém um contexto existente
     */
    getContext(contextId: string): IAIContext | null;
    /**
     * Atualiza o contexto com uma nova mensagem
     */
    updateContext(contextId: string, message: IChatMessage): void;
    /**
     * Remove um contexto
     */
    removeContext(contextId: string): boolean;
    /**
     * Lista todos os contextos ativos
     */
    listContexts(): string[];
    /**
     * Limpa o histórico de mensagens de um contexto mantendo o prompt do sistema
     */
    clearContext(contextId: string): void;
    /**
     * Faz uma pergunta simples sem contexto
     */
    askQuestion(question: string, options?: IQuestionOptions): Promise<IAIResponse>;
    /**
     * Faz uma pergunta com contexto de conversa
     */
    askWithContext(contextId: string, question: string, options?: IQuestionOptions): Promise<IAIResponse>;
    /**
     * Gera uma resposta em streaming
     */
    askWithStreaming(question: string, contextId?: string, options?: IQuestionOptions): Promise<import("ai").StreamTextResult<import("ai").ToolSet, never>>;
    /**
     * Analisa texto e retorna informações estruturadas básicas
     */
    analyzeText(text: string, instructions?: string): Promise<ITextAnalysisResult>;
    /**
     * Gera resumo de um texto
     */
    summarizeText(text: string, maxLength?: number): Promise<string>;
    /**
     * Classifica texto em categorias
     */
    classifyText(text: string, categories: string[], includeConfidence?: boolean): Promise<string | ITextClassificationResult>;
    /**
     * Obtém estatísticas de uso dos contextos
     */
    getContextStats(): Record<string, IContextStats>;
    /**
     * Exporta um contexto para backup
     */
    exportContext(contextId: string): IAIContext | null;
    /**
     * Importa um contexto de backup
     */
    importContext(contextId: string, context: IAIContext): void;
}
export declare const createAIService: (config?: IAIServiceConfig) => AIService;
export declare const getAIService: () => AIService;
export declare const useAskAI: (question: string, contextId?: string, options?: IQuestionOptions) => Promise<IAIResponse>;
export default AIService;
