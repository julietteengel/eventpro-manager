export interface Event {
  id: string;
  name: string;
  description: string;
  image: string;
  date: string;
  price: number;
  currentDynamicPrice?: number;
  priceFactors?: {
    basePrice: number;
    peakMultiplier: number;
    lowDemandDiscount: number;
    weatherAdjustment: number;
    demandLevel: 'high' | 'medium' | 'low';
    salesPace: string;
    peakHours: string;
    weatherImpact: string;
    specialFactors?: string[];
  };
  category: string;
}

export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'Summer Music Festival',
    description: 'Join us for an unforgettable night of music under the stars! Featuring top artists from around the world in a magical outdoor setting.',
    image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-07-15',
    price: 89,
    currentDynamicPrice: 115,
    priceFactors: {
      basePrice: 89,
      peakMultiplier: 1.3,
      lowDemandDiscount: 0.15,
      weatherAdjustment: 1.0,
      demandLevel: 'high',
      salesPace: 'Vendendo 85 ingressos por dia',
      peakHours: 'Pico de vendas: 18h-21h nos fins de semana',
      weatherImpact: 'Evento ao ar livre - chuva reduz vendas em 25%',
      specialFactors: ['Fim de semana', 'Artista internacional', 'Capacidade limitada']
    },
    category: 'Music'
  },
  {
    id: '2',
    name: 'Tech Conference 2024',
    description: 'Discover the latest innovations in technology. Network with industry leaders and learn about cutting-edge developments shaping our future.',
    image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-08-22',
    price: 199,
    currentDynamicPrice: 179,
    priceFactors: {
      basePrice: 199,
      peakMultiplier: 1.2,
      lowDemandDiscount: 0.10,
      weatherAdjustment: 1.0,
      demandLevel: 'medium',
      salesPace: 'Vendendo 25 ingressos por dia',
      peakHours: 'Maior procura durante horário comercial',
      weatherImpact: 'Evento indoor - clima não afeta vendas',
      specialFactors: ['Desconto early bird ativo', 'Evento corporativo']
    },
    category: 'Conference'
  },
  {
    id: '3',
    name: 'Food & Wine Gala',
    description: 'A culinary journey featuring renowned chefs and premium wines. Experience exquisite flavors in an elegant atmosphere.',
    image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-09-10',
    price: 150,
    currentDynamicPrice: 195,
    priceFactors: {
      basePrice: 150,
      peakMultiplier: 1.4,
      lowDemandDiscount: 0.20,
      weatherAdjustment: 1.0,
      demandLevel: 'high',
      salesPace: 'Vendendo 45 ingressos por dia - lista de espera ativa',
      peakHours: 'Pico: sextas à noite e fins de semana',
      weatherImpact: 'Evento indoor com terraço - chuva afeta levemente',
      specialFactors: ['Chef Michelin confirmado', 'Vinhos premium', 'Capacidade reduzida']
    },
    category: 'Food & Drink'
  },
  {
    id: '4',
    name: 'Art & Culture Expo',
    description: 'Explore contemporary art and cultural exhibitions from talented artists. Immerse yourself in creativity and inspiration.',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-10-05',
    price: 45,
    category: 'Art'
  },
  {
    id: '5',
    name: 'Sports Championship',
    description: 'Witness thrilling competition as top athletes compete for the championship title. Experience the excitement live!',
    image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-11-18',
    price: 75,
    currentDynamicPrice: 65,
    priceFactors: {
      basePrice: 75,
      peakMultiplier: 1.5,
      lowDemandDiscount: 0.25,
      weatherAdjustment: 0.9,
      demandLevel: 'low',
      salesPace: 'Vendendo 12 ingressos por dia',
      peakHours: 'Vendas concentradas nos fins de semana',
      weatherImpact: 'Evento ao ar livre - previsão de chuva reduz interesse',
      specialFactors: ['Promoção ativa', 'Time local não classificado']
    },
    category: 'Sports'
  },
  {
    id: '6',
    name: 'Comedy Night Special',
    description: 'Laugh until your sides hurt with our lineup of hilarious comedians. A perfect night out for comedy lovers.',
    image: 'https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800',
    date: '2024-12-01',
    price: 35,
    category: 'Comedy'
  }
];