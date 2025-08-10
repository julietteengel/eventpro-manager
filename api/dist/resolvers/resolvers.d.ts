export declare const resolvers: {
    Query: {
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
        forecast: (_: any, { input }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        forecastByCity: (_: any, { city, units }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        forecastByCoordinates: (_: any, { lat, lon, units }: import("./types/resolverTypes.js").WeatherResolverArgs) => Promise<import("../interfaces/IWeather.js").ProcessedForecastData>;
        userConfigurations: () => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument[]>;
        userConfiguration: (_: any, { id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        userConfigurationByUserId: (_: any, { user_id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        products: () => Promise<import("../interfaces/IProduct.js").ProductDocument[]>;
        product: (_: any, { id }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument | null>;
        users: () => Promise<import("../interfaces/IUser.js").UserDocument[]>;
        user: (_: any, { id }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument | null>;
    };
    Mutation: {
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
        createUserConfiguration: (_: any, { input }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument>;
        updateUserConfiguration: (_: any, { id, input }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<import("../interfaces/IUserConfiguration.js").UserConfigurationDocument | null>;
        deleteUserConfiguration: (_: any, { id }: import("./types/resolverTypes.js").UserConfigurationResolverArgs) => Promise<boolean>;
        createProduct: (_: any, { input }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument>;
        updateProduct: (_: any, { id, input }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<import("../interfaces/IProduct.js").ProductDocument | null>;
        deleteProduct: (_: any, { id }: import("./types/resolverTypes.js").ProductResolverArgs) => Promise<boolean>;
        createUser: (_: any, { input }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument>;
        updateUser: (_: any, { id, input }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<import("../interfaces/IUser.js").UserDocument | null>;
        deleteUser: (_: any, { id }: import("./types/resolverTypes.js").UserResolverArgs) => Promise<boolean>;
    };
};
