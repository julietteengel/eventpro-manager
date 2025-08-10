import { Event } from '../../models/Event.js'; // Implemente o model conforme necessário
import { IEvent } from '../../interfaces/IEvent.js';

export const eventQueries = {
  // Lista todos os eventos
  events: async (): Promise<IEvent[]> => {
    return await Event.find().sort({ date: 1 });
  },

  // Busca evento por ID
  event: async (_: any, { id }: { id: string }): Promise<IEvent | null> => {
    return await Event.findById(id);
  }
};