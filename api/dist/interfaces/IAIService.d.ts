export interface IAIServiceConfig {
    apiKey: string;
    model?: string;
    maxTokens?: number;
    temperature?: number;
}
export interface IChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp?: Date;
}
export interface IAIContext {
    messages: IChatMessage[];
    systemPrompt?: string;
    metadata?: Record<string, any>;
}
export interface IQuestionOptions {
    temperature?: number;
    maxTokens?: number;
    stream?: boolean;
    format?: 'text' | 'json';
}
export interface IAIResponse {
    content: string;
    usage?: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
    finishReason?: string;
}
export interface ITextAnalysisResult {
    sentiment?: 'positive' | 'negative' | 'neutral';
    category?: string;
    keywords?: string[];
    summary?: string;
    confidence?: number;
}
export interface ITextSummaryResult {
    summary: string;
    originalLength: number;
    summaryLength: number;
}
export interface ITextClassificationResult {
    category: string;
    confidence?: number;
}
export interface IContextStats {
    messageCount: number;
    lastActivity?: Date;
    hasSystemPrompt: boolean;
    metadata?: Record<string, any>;
}
export interface IAIService {
    createContext(contextId: string, systemPrompt?: string, metadata?: Record<string, any>): IAIContext;
    getContext(contextId: string): IAIContext | null;
    updateContext(contextId: string, message: IChatMessage): void;
    removeContext(contextId: string): boolean;
    listContexts(): string[];
    clearContext(contextId: string): void;
    askQuestion(question: string, options?: IQuestionOptions): Promise<IAIResponse>;
    askWithContext(contextId: string, question: string, options?: IQuestionOptions): Promise<IAIResponse>;
    askWithStreaming(question: string, contextId?: string, options?: IQuestionOptions): Promise<any>;
    analyzeText(text: string, instructions?: string): Promise<ITextAnalysisResult>;
    summarizeText(text: string, maxLength?: number): Promise<string>;
    classifyText(text: string, categories: string[], includeConfidence?: boolean): Promise<string | ITextClassificationResult>;
    getContextStats(): Record<string, IContextStats>;
    exportContext(contextId: string): IAIContext | null;
    importContext(contextId: string, context: IAIContext): void;
}
