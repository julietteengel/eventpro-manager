export declare const aiQueries: {
    askAI: (_: any, args: {
        question: string;
        temperature?: number;
        maxTokens?: number;
    }) => Promise<{
        content: string;
        usage: {
            promptTokens: number;
            completionTokens: number;
            totalTokens: number;
        } | undefined;
        finishReason: string | undefined;
    }>;
    askAIWithContext: (_: any, args: {
        contextId: string;
        question: string;
        temperature?: number;
        maxTokens?: number;
    }) => Promise<{
        content: string;
        usage: {
            promptTokens: number;
            completionTokens: number;
            totalTokens: number;
        } | undefined;
        finishReason: string | undefined;
    }>;
    analyzeText: (_: any, args: {
        text: string;
        analysisType?: string;
    }) => Promise<{
        analysis: string;
        analysisType: string;
    }>;
    summarizeText: (_: any, args: {
        text: string;
        maxLength?: number;
    }) => Promise<{
        summary: string;
        originalLength: number;
        summaryLength: number;
    }>;
    classifyText: (_: any, args: {
        text: string;
        categories: string[];
        includeConfidence?: boolean;
    }) => Promise<{
        category: string;
        confidence: null;
    } | {
        category: string;
        confidence: number | undefined;
    }>;
    getAIContext: (_: any, args: {
        contextId: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        messages: {
            role: "user" | "assistant" | "system";
            content: string;
            timestamp: string | undefined;
        }[];
        systemPrompt: string | undefined;
        metadata: string | null;
    }>;
    listAIContexts: () => Promise<{
        contextId: string;
        messageCount: number;
        lastActivity: string | null;
        hasSystemPrompt: boolean;
        metadata: string | null;
    }[]>;
};
