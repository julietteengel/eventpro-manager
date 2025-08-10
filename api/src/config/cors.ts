import cors from 'cors';

// Permite todas as origens e métodos, sem restrições
export const corsOptions = {
	origin: '*',
	methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
	credentials: true,
};

export default cors(corsOptions);
