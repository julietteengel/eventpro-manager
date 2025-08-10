import { getAIService } from '../../services/AIService.js';
import { Event } from '../../models/Event.js';
import { IEvent } from '../../interfaces/IEvent.js';
import { IResolverContext } from '../../interfaces/IResolverContext.js';

interface GetEventDynamicPricingArgs {
  eventId: string;
  aiPrompt: string;
}

export const aiQueries = {
    /**
     * Aplica um prompt de IA a um evento para gerar parâmetros de precificação dinâmica.
     */
    async getEventDynamicPricing(
      _: any, 
      { eventId, aiPrompt }: GetEventDynamicPricingArgs, 
      context: IResolverContext
    ): Promise<string> {
      try {
        const event: IEvent | null = await Event.findById(eventId);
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

      } catch (error) {
        console.error('Erro ao gerar precificação dinâmica:', error);
        throw new Error('Não foi possível gerar a precificação dinâmica.');
      }
    },
};