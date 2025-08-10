import { getAIService } from '../../services/AIService.js';
import { Product } from '../../models/Product.js';
import { IPriceSetting, IProduct } from '../../interfaces/IProduct.js';
import { IResolverContext } from '../../interfaces/IResolverContext.js';
import { GetProductDynamicPricingArgs } from '../types/resolverTypes.js';
import connectDB from '../../config/database.js';
import { json } from 'stream/consumers';

export const aiQueries = {
    /**
     * Aplica um prompt de IA a um evento para gerar parâmetros de precificação dinâmica.
     */
    askAI: async (_: any, args: { question: string; temperature?: number; maxTokens?: number }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no askAI: ${error.message}`);
    }
  },

  askAIWithContext: async (_: any, args: {
    contextId: string;
    question: string;
    temperature?: number;
    maxTokens?: number;
  }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no askAIWithContext: ${error.message}`);
    }
  },

  analyzeText: async (_: any, args: { text: string; analysisType?: string }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no analyzeText: ${error.message}`);
    }
  },

  summarizeText: async (_: any, args: { text: string; maxLength?: number }) => {
    try {
      const aiService = getAIService();
      const summary = await aiService.summarizeText(args.text, args.maxLength);

      return {
        summary,
        originalLength: args.text.length,
        summaryLength: summary.length
      };
    } catch (error: any) {
      throw new Error(`Erro no summarizeText: ${error.message}`);
    }
  },

  classifyText: async (_: any, args: {
    text: string;
    categories: string[];
    includeConfidence?: boolean;
  }) => {
    try {
      const aiService = getAIService();
      const result = await aiService.classifyText(
        args.text,
        args.categories,
        args.includeConfidence || false
      );

      if (typeof result === 'string') {
        return {
          category: result,
          confidence: null
        };
      } else {
        return {
          category: result.category,
          confidence: result.confidence
        };
      }
    } catch (error: any) {
      throw new Error(`Erro no classifyText: ${error.message}`);
    }
  },

  getAIContext: async (_: any, args: { contextId: string }) => {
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
    } catch (error: any) {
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
    } catch (error: any) {
      throw new Error(`Erro no listAIContexts: ${error.message}`);
    }
  },

  async getProductDynamicPricing(
    _: any,
    { productId, aiPrompt }: GetProductDynamicPricingArgs,
  ): Promise<string> {
      try {
        console.log('🔗 Conectando ao banco de dados...');
        await connectDB();
        console.log('✅ Conectado com sucesso');
        console.log(`🔍 Buscando produto com ID: ${productId}`);
        const product: IProduct | null = await Product.findById(productId);
        if (!product) {
          throw new Error('Produto não encontrado.');
        }

        const productDataForAI = `

        chat voce é um especialista em precificação dinâmica de produtos.
        entenda que o produto a seguir é um evento e deve ser precificado de acordo com as condições do evento.
        if a condição do evento for favorável, o preço deve ser aumentado.
        if a condição do evento for desfavorável, o preço deve ser diminuído.


          Nome do Produto: ${product.name}
          Descrição: ${product.description}
          Preço Base: ${product.base_price}
          Preço Atual: ${product.current_price}
          Preço Máximo: ${product.max_price ?? 'N/A'}
          Preço Mínimo: ${product.min_price ?? 'N/A'}
          Data do Evento: ${product.product_event_date ?? 'N/A'}
          Estoque: ${product.stock}
        `;

        const finalPrompt =
        `
        Com base nas seguintes informações de um evento:
        ${productDataForAI}
    ${aiPrompt}

Gere um JSON no seguinte formato:
 unidade de medida: % | unit
 value: <valor numérico> number between 0 and 10
    type:  MUST BE increase | decrease
{
  "price_setting": {
    "weather": {
      "type": "<tipo de condição climática>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>"
    },
    "demand": {
      "type": "<tipo de demanda>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>"
    },
    "holidays": {
      "type": "<tipo de feriado>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>"
    },
    "gender": {
      "type": "<gênero alvo>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>"
    },
    "is_peak_hours_enabled": <true ou false>,
    "peak_hours": {
      "type": "<tipo de variação por horário de pico>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>",
      "peak_hours": {
        "start": "<hora início>",
        "end": "<hora fim>"
      }
    },
    "is_time_enabled": <true ou false>,
    "time_config": {
      "type": "<tipo de variação por tempo>",
      "value": <valor numérico>,
      "type_unit": "<unidade de medida>",
      "peak_hours": {
        "start": "<hora início>",
        "end": "<hora fim>"
      }
    }
  }
}

Preencha os valores de forma coerente com o contexto do evento.
Não adicione explicações, apenas retorne o JSON puro.
REGRAS OBRIGATÓRIAS:
- O campo "type" deve ser APENAS "increase" ou "decrease" (NUNCA "not_applicable")
- O campo "value" deve ser um número entre 0 e 100
- O campo "type_unit" deve ser APENAS "%" ou "unit"
- Se não aplicável, use "increase" com value 0
- Dias da semana: "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"
- Estações: "spring", "summer", "autumn", "winter"
- Retorne APENAS o JSON, sem explicações
        `

        const aiService = getAIService();
        const aiResult = await aiService.askQuestion(finalPrompt);
        const priceSettings: {
            price_setting: IPriceSetting;
        } = JSON.parse(aiResult.content.replace('```json', '').replace('```', ''));
        console.log(priceSettings);
        return JSON.stringify(priceSettings.price_setting, null, 2);

      } catch (error) {
        console.error('Erro ao gerar precificação dinâmica:', error);
        throw new Error('Não foi possível gerar a precificação dinâmica.');
      }
    },
};
