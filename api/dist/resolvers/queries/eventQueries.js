import { Event } from '../../models/Event.js'; // Implemente o model conforme necessário
export const eventQueries = {
    // Lista todos os eventos
    events: async () => {
        return await Event.find().sort({ date: 1 });
    },
    // Busca evento por ID
    event: async (_, { id }) => {
        return await Event.findById(id);
    }
};
//# sourceMappingURL=eventQueries.js.map