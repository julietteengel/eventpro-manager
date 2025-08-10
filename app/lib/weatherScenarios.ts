export interface WeatherScenario {
  condition: string;
  description: string;
  impact: string;
  priceMultiplier: number;
  affectedProducts: string[];
}

export const weatherScenarios: WeatherScenario[] = [
  {
    condition: 'sunny',
    description: '☀️ Perfect sunny day - 28°C, clear skies',
    impact: 'High demand for outdoor activities',
    priceMultiplier: 1.25,
    affectedProducts: ['Beach Tennis Court', 'Rooftop Event Space', 'Football Field']
  },
  {
    condition: 'rainy',
    description: '🌧️ Heavy rain expected - 18°C, 85% chance rain',
    impact: 'Reduced outdoor bookings',
    priceMultiplier: 0.75,
    affectedProducts: ['Beach Tennis Court', 'Football Field', 'Rooftop Event Space']
  },
  {
    condition: 'hot',
    description: '🔥 Extreme heat warning - 38°C, sunny',
    impact: 'Mixed impact: high AC costs, some activities less appealing',
    priceMultiplier: 0.9,
    affectedProducts: ['Football Field', 'Padel Court']
  },
  {
    condition: 'perfect',
    description: '🌤️ Perfect weather - 24°C, partly cloudy, light breeze',
    impact: 'Optimal conditions for all activities',
    priceMultiplier: 1.15,
    affectedProducts: ['Beach Tennis Court', 'Padel Court', 'Football Field', 'Rooftop Event Space']
  },
  {
    condition: 'windy',
    description: '💨 Strong winds - 22°C, 45 km/h winds',
    impact: 'Affects outdoor court sports negatively',
    priceMultiplier: 0.85,
    affectedProducts: ['Beach Tennis Court', 'Padel Court']
  }
];

export const getWeatherScenario = (condition: string): WeatherScenario => {
  return weatherScenarios.find(s => s.condition === condition) || weatherScenarios[0];
};