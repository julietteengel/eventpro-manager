export interface WeatherScenario {
  condition: string;
  description: string;
  impact: string;
  priceMultiplier: number;
  affectedProducts: string[];
}

// Dynamic weather variations to make each session feel different
const weatherVariations = {
  sunny: [
    { description: '☀️ Beautiful sunny day - 26°C, clear blue skies', impact: 'Perfect conditions boost outdoor demand' },
    { description: '☀️ Bright sunshine - 28°C, no clouds in sight', impact: 'High demand for all outdoor venues' },
    { description: '☀️ Gorgeous weather - 24°C, brilliant sunshine', impact: 'Ideal conditions for outdoor activities' },
    { description: '☀️ Excellent day - 27°C, crystal clear skies', impact: 'Premium weather drives bookings up' }
  ],
  rainy: [
    { description: '🌧️ Light drizzle - 19°C, misty conditions', impact: 'Indoor venues see increased bookings' },
    { description: '🌧️ Steady rain - 16°C, overcast and wet', impact: 'Outdoor bookings significantly down' },
    { description: '🌧️ Intermittent showers - 21°C, unpredictable', impact: 'Weather uncertainty affects demand' },
    { description: '🌧️ Heavy rain - 18°C, persistent downpour', impact: 'Major shift to indoor activities' }
  ],
  cloudy: [
    { description: '☁️ Overcast skies - 22°C, gray but comfortable', impact: 'Neutral impact on bookings' },
    { description: '☁️ Partly cloudy - 23°C, mixed sun and clouds', impact: 'Moderate activity levels expected' },
    { description: '☁️ Heavy clouds - 20°C, no sun breaking through', impact: 'Slightly reduced outdoor interest' },
    { description: '☁️ Variable clouds - 25°C, changing conditions', impact: 'Normal booking patterns continue' }
  ],
  stormy: [
    { description: '⛈️ Thunderstorm warning - 17°C, severe weather alert', impact: 'Outdoor events cancelled or postponed' },
    { description: '⛈️ Heavy storms - 15°C, lightning and downpours', impact: 'Safety concerns drastically reduce bookings' },
    { description: '⛈️ Storm system - 18°C, dangerous conditions', impact: 'Major disruption to all outdoor venues' }
  ]
};

function getRandomWeatherVariation(condition: string, location?: string) {
  const variations = weatherVariations[condition as keyof typeof weatherVariations];
  if (!variations) return null;
  
  // Use a simple hash of the condition + location to get consistent but varied results
  const hashInput = condition + (location || '');
  const hash = hashInput.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  const index = Math.abs(hash) % variations.length;
  
  const variation = variations[index];
  
  // Add location-specific temperature adjustments
  let tempAdjustment = 0;
  if (location) {
    if (location.includes('São Paulo')) tempAdjustment = +6; // Warm subtropical
    else if (location.includes('Rio de Janeiro')) tempAdjustment = +8; // Hot tropical
    else if (location.includes('Berlin')) tempAdjustment = -2; // Continental, cooler
    else if (location.includes('Munich')) tempAdjustment = -3; // Alpine influence
    else if (location.includes('Hamburg')) tempAdjustment = -4; // North Sea, coolest
  }
  
  // Extract and adjust temperature from description
  const tempMatch = variation.description.match(/(\d+)°C/);
  if (tempMatch && tempAdjustment !== 0) {
    const originalTemp = parseInt(tempMatch[1]);
    const newTemp = originalTemp + tempAdjustment;
    return {
      ...variation,
      description: variation.description.replace(/\d+°C/, `${newTemp}°C`)
    };
  }
  
  return variation;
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
    condition: 'cloudy',
    description: '☁️ Overcast conditions - 22°C, gray skies',
    impact: 'Neutral weather impact',
    priceMultiplier: 1.0,
    affectedProducts: []
  },
  {
    condition: 'stormy',
    description: '⛈️ Severe weather warning - 16°C, thunderstorms',
    impact: 'Significant disruption to outdoor events',
    priceMultiplier: 0.65,
    affectedProducts: ['Beach Tennis Court', 'Football Field', 'Rooftop Event Space', 'Padel Court']
  }
];

export const getWeatherScenario = (condition: string, location?: string): WeatherScenario => {
  const baseScenario = weatherScenarios.find(s => s.condition === condition) || weatherScenarios[0];
  const variation = getRandomWeatherVariation(condition, location);
  
  // If we have a variation, use it; otherwise use the base scenario
  if (variation) {
    return {
      ...baseScenario,
      description: variation.description,
      impact: variation.impact
    };
  }
  
  return baseScenario;
};