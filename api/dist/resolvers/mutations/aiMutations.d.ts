export declare const aiMutations: {
    createAIContext: (_: any, args: {
        contextId: string;
        systemPrompt?: string;
        metadata?: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        systemPrompt: string | undefined;
        metadata: string | null;
        created: boolean;
        removed: boolean;
        cleared: boolean;
        messageAdded: boolean;
        exported: boolean;
        imported: boolean;
    }>;
    removeAIContext: (_: any, args: {
        contextId: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        systemPrompt: null;
        metadata: null;
        created: boolean;
        removed: boolean;
        cleared: boolean;
        messageAdded: boolean;
        exported: boolean;
        imported: boolean;
    }>;
    clearAIContext: (_: any, args: {
        contextId: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        systemPrompt: string | null;
        metadata: string | null;
        created: boolean;
        removed: boolean;
        cleared: boolean;
        messageAdded: boolean;
        exported: boolean;
        imported: boolean;
    }>;
    addMessageToContext: (_: any, args: {
        contextId: string;
        role: string;
        content: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        systemPrompt: string | null;
        metadata: string | null;
        created: boolean;
        removed: boolean;
        cleared: boolean;
        messageAdded: boolean;
        exported: boolean;
        imported: boolean;
    }>;
    exportAIContext: (_: any, args: {
        contextId: string;
    }) => Promise<{
        contextId: string;
        exportData: string;
        exported: boolean;
    }>;
    importAIContext: (_: any, args: {
        contextId: string;
        exportData: string;
    }) => Promise<{
        contextId: string;
        messageCount: number;
        systemPrompt: string | null;
        metadata: string | null;
        created: boolean;
        removed: boolean;
        cleared: boolean;
        messageAdded: boolean;
        exported: boolean;
        imported: boolean;
    }>;
    processCustomerFeedback: (_: any, args: {
        feedback: string;
        contextId?: string;
    }) => Promise<{
        originalFeedback: string;
        analysis: string;
        contextId: string | null;
        processed: boolean;
    }>;
    generateProductDescription: (_: any, args: {
        productName: string;
        features: string[];
        targetAudience?: string;
        tone?: string;
    }) => Promise<{
        productName: string;
        description: string;
        generated: boolean;
    }>;
};
