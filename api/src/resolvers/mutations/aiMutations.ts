import { IPriceSetting, IProduct, ProductDocument } from '@/interfaces/IProduct.js';
import { getAIService } from '../../services/AIService.js';
import { GetProductDynamicPricingArgs } from '../types/resolverTypes.js';
import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';
import { runPriceUpdatePipeline } from '../../scripts/pipelines/priceUpdatePipeline.js';

export const aiMutations = {
  createAIContext: async (_: any, args: {
    contextId: string;
    systemPrompt?: string;
    metadata?: string;
  }) => {
    try {
      const aiService = getAIService();

      const context = await aiService.createContext(
        args.contextId,
        args.systemPrompt,
        args.metadata ? JSON.parse(args.metadata) : undefined
      );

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
    } catch (error: any) {
      throw new Error(`Erro no createAIContext: ${error.message}`);
    }
  },

  removeAIContext: async (_: any, args: { contextId: string }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no removeAIContext: ${error.message}`);
    }
  },

  clearAIContext: async (_: any, args: { contextId: string }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no clearAIContext: ${error.message}`);
    }
  },

  addMessageToContext: async (_: any, args: {
    contextId: string;
    role: string;
    content: string;
  }) => {
    try {
      const aiService = getAIService();

      aiService.updateContext(args.contextId, {
        role: args.role as 'user' | 'assistant' | 'system',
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
    } catch (error: any) {
      throw new Error(`Erro no addMessageToContext: ${error.message}`);
    }
  },

  exportAIContext: async (_: any, args: { contextId: string }) => {
    try {
      const aiService = getAIService();
      const exportData = aiService.exportContext(args.contextId);

      return {
        contextId: args.contextId,
        exportData: JSON.stringify(exportData),
        exported: true
      };
    } catch (error: any) {
      throw new Error(`Erro no exportAIContext: ${error.message}`);
    }
  },

  importAIContext: async (_: any, args: {
    contextId: string;
    exportData: string;
  }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no importAIContext: ${error.message}`);
    }
  },

  processCustomerFeedback: async (_: any, args: {
    feedback: string;
    contextId?: string;
  }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no processCustomerFeedback: ${error.message}`);
    }
  },

  generateProductDescription: async (_: any, args: {
    productName: string;
    features: string[];
    targetAudience?: string;
    tone?: string;
  }) => {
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
    } catch (error: any) {
      throw new Error(`Erro no generateProductDescription: ${error.message}`);
    }
  },
    async setProductDynamicPricing(
      _: any,
      { productId, aiPrompt }: GetProductDynamicPricingArgs,
    ): Promise<string> {
        try {
          console.log('🔗 Conectando ao banco de dados...');
          await connectDB();
          console.log('✅ Conectado com sucesso');
          console.log(`🔍 Buscando produto com ID: ${productId}`);
          const product: ProductDocument | null = await Product.findById(productId);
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

          // Update product with new price settings
          product.price_setting = priceSettings.price_setting;
          await product.save();

          await runPriceUpdatePipeline()
          return JSON.stringify(priceSettings.price_setting, null, 2);
        } catch (error) {
          console.error('Erro ao gerar precificação dinâmica:', error);
          throw new Error('Não foi possível gerar a precificação dinâmica.');
        }
      },
};
