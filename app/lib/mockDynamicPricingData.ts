interface PricingFactor {
  name: string;
  impact: number; // percentage impact
  isActive: boolean;
  description: string;
  type: 'increase' | 'decrease';
}

interface ProductPricing {
  id: string;
  name: string;
  basePrice: number;
  currentPrice: number;
  minPrice: number;
  maxPrice: number;
  priceChange: number; // percentage change from base
  factors: PricingFactor[];
  priceHistory: Array<{ time: string; price: number; factors: string[] }>;
}

interface DynamicPricingDashboard {
  globalPriceChange: number; // average change across all products
  totalRevenueLift: number; // additional revenue from dynamic pricing
  activePricingEvents: number;
  activeFactorDetails: Array<{ name: string; type: 'increase' | 'decrease' }>;
  products: ProductPricing[];
  weatherCondition: string;
  currentDemand: 'low' | 'medium' | 'high';
  isHoliday: boolean;
  isPeakHours: boolean;
}

// Simple seeded random number generator
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  random(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
}

export const generateDynamicPricingData = (timeRange: 'day' | 'week' | 'month' = 'day'): DynamicPricingDashboard => {
  // Create seeded random generator based on time range to ensure consistency
  const seedMap = { 'day': 12345, 'week': 67890, 'month': 54321 };
  const rng = new SeededRandom(seedMap[timeRange]);
  // Mock current conditions with more realistic probabilities
  const weatherConditions = ['sunny', 'rainy', 'cloudy', 'stormy'];
  const currentWeather = weatherConditions[Math.floor(rng.random() * weatherConditions.length)];
  
  // More balanced demand distribution (equal probability)
  const demandRand = rng.random();
  const currentDemand = demandRand > 0.66 ? 'high' : demandRand > 0.33 ? 'medium' : 'low';
  
  const isHoliday = rng.random() > 0.95; // Holidays are rare (5% chance)
  const isPeakHours = rng.random() > 0.7; // Peak hours are 30% of time

  const baseProducts = [
    { id: '1', name: 'Trampoline Session', basePrice: 25, minPrice: 15, maxPrice: 50 },
    { id: '2', name: 'Beach Tennis Court', basePrice: 45, minPrice: 25, maxPrice: 75 },
    { id: '3', name: 'Padel Court', basePrice: 42, minPrice: 20, maxPrice: 70 },
    { id: '4', name: 'Football Field', basePrice: 88, minPrice: 60, maxPrice: 150 },
    { id: '5', name: 'Rooftop Event Space', basePrice: 165, minPrice: 100, maxPrice: 300 }
  ];

  const products: ProductPricing[] = baseProducts.map(product => {
    const factors: PricingFactor[] = [];
    let currentPrice = product.basePrice;
    let totalImpact = 0;

    // Weather factor - always add some weather impact
    if (currentWeather === 'sunny') {
      const impact = rng.random() * 15 + 5; // 5-20% increase
      factors.push({
        name: 'Sunny Weather',
        impact,
        isActive: true,
        description: 'Perfect weather drives higher demand',
        type: 'increase'
      });
      totalImpact += impact;
    } else if (currentWeather === 'rainy') {
      const impact = rng.random() * 12 + 8; // 8-20% decrease
      factors.push({
        name: 'Rainy Weather',
        impact,
        isActive: true,
        description: 'Rain reduces outdoor activity interest',
        type: 'decrease'
      });
      totalImpact -= impact;
    } else if (currentWeather === 'cloudy') {
      const impact = rng.random() * 10 + 2; // 2-12% decrease
      factors.push({
        name: 'Cloudy Weather',
        impact,
        isActive: true,
        description: 'Overcast conditions reduce demand slightly',
        type: 'decrease'
      });
      totalImpact -= impact;
    } else {
      // Add neutral weather factor
      const impact = rng.random() * 8 + 2; // 2-10% variation
      factors.push({
        name: 'Weather Impact',
        impact,
        isActive: true,
        description: 'Current weather conditions affecting demand',
        type: rng.random() > 0.5 ? 'increase' : 'decrease'
      });
      totalImpact += rng.random() > 0.5 ? impact : -impact;
    }

    // Demand factor - always add demand impact
    if (currentDemand === 'high') {
      const impact = rng.random() * 20 + 15; // 15-35% increase
      factors.push({
        name: 'High Demand',
        impact,
        isActive: true,
        description: 'Increased bookings drive prices up',
        type: 'increase'
      });
      totalImpact += impact;
    } else if (currentDemand === 'low') {
      const impact = rng.random() * 15 + 10; // 10-25% decrease
      factors.push({
        name: 'Low Demand',
        impact,
        isActive: true,
        description: 'Lower interest allows for competitive pricing',
        type: 'decrease'
      });
      totalImpact -= impact;
    } else {
      // Medium demand - can be slight increase or decrease
      const impact = rng.random() * 8 + 2; // 2-10% impact
      const isIncrease = rng.random() > 0.4; // 60% chance increase, 40% decrease
      factors.push({
        name: 'Moderate Demand',
        impact,
        isActive: true,
        description: isIncrease ? 'Steady booking activity' : 'Moderate competition keeps prices stable',
        type: isIncrease ? 'increase' : 'decrease'
      });
      totalImpact += isIncrease ? impact : -impact;
    }

    // Holiday factor
    if (isHoliday) {
      const impact = rng.random() * 20 + 15; // 15-35% increase
      factors.push({
        name: 'Holiday Premium',
        impact,
        isActive: true,
        description: 'Holiday period increases demand',
        type: 'increase'
      });
      totalImpact += impact;
    }

    // Peak hours factor
    if (isPeakHours) {
      const impact = rng.random() * 15 + 8; // 8-23% increase
      factors.push({
        name: 'Peak Hours',
        impact,
        isActive: true,
        description: 'High-demand time slot',
        type: 'increase'
      });
      totalImpact += impact;
    } else {
      // Off-peak discount (opposite of peak hours)
      if (rng.random() > 0.7) { // 30% chance during off-peak
        const impact = rng.random() * 10 + 5; // 5-15% decrease
        factors.push({
          name: 'Off-Peak Discount',
          impact,
          isActive: true,
          description: 'Lower demand time slot pricing',
          type: 'decrease'
        });
        totalImpact -= impact;
      }
    }

    // Add competitive/market pressure factors (sometimes decrease prices)
    if (rng.random() > 0.6) { // 40% chance
      const impact = rng.random() * 8 + 3; // 3-11% adjustment
      const isCompetitive = rng.random() > 0.7; // 30% chance of competitive pressure
      factors.push({
        name: isCompetitive ? 'Market Competition' : 'Premium Positioning',
        impact,
        isActive: true,
        description: isCompetitive ? 'Competitive pricing to match market' : 'Premium brand positioning',
        type: isCompetitive ? 'decrease' : 'increase'
      });
      totalImpact += isCompetitive ? -impact : impact;
    }
    
    // Demographics adjustment (sometimes active)
    if (rng.random() > 0.4) { // 60% chance
      const demImpact = rng.random() * 6 + 2; // 2-8% adjustment
      const demIsIncrease = rng.random() > 0.5; // 50/50 chance
      factors.push({
        name: 'Demographics',
        impact: demImpact,
        isActive: true,
        description: demIsIncrease ? 'Target audience premium' : 'Accessibility pricing',
        type: demIsIncrease ? 'increase' : 'decrease'
      });
      totalImpact += demIsIncrease ? demImpact : -demImpact;
    }

    // Realistic seasonal adjustment based on current month
    const currentMonth = new Date().getMonth(); // 0-11
    let seasonImpact = 0;
    let seasonType: 'increase' | 'decrease' = 'increase';
    let seasonName = 'Seasonal Factor';
    
    // Outdoor activities seasonal patterns
    if (currentMonth >= 5 && currentMonth <= 8) { // June-September (Summer)
      seasonImpact = rng.random() * 12 + 8; // 8-20% increase
      seasonType = 'increase';
      seasonName = 'Summer Season';
    } else if (currentMonth >= 2 && currentMonth <= 4) { // March-May (Spring)
      seasonImpact = rng.random() * 8 + 5; // 5-13% increase
      seasonType = 'increase';
      seasonName = 'Spring Season';
    } else if (currentMonth >= 9 && currentMonth <= 10) { // October-November (Fall)
      seasonImpact = rng.random() * 6 + 2; // 2-8% decrease
      seasonType = 'decrease';
      seasonName = 'Fall Season';
    } else { // December-February (Winter)
      // Indoor venues get boost, outdoor get decrease
      if (product.name.includes('Trampoline')) {
        seasonImpact = rng.random() * 8 + 5; // 5-13% increase (indoor activity)
        seasonType = 'increase';
        seasonName = 'Winter Indoor Boost';
      } else {
        seasonImpact = rng.random() * 12 + 8; // 8-20% decrease (outdoor)
        seasonType = 'decrease';
        seasonName = 'Winter Season';
      }
    }
    
    factors.push({
      name: seasonName,
      impact: seasonImpact,
      isActive: true,
      description: `${seasonName.split(' ')[0]} weather patterns affect demand`,
      type: seasonType
    });
    totalImpact += seasonType === 'increase' ? seasonImpact : -seasonImpact;
    
    // Add random promotional/discount factors
    if (rng.random() > 0.8) { // 20% chance
      const promoImpact = rng.random() * 12 + 8; // 8-20% decrease
      const promoTypes = ['Early Bird Special', 'Loyalty Discount', 'Group Booking Rate', 'Flash Sale'];
      const promoName = promoTypes[Math.floor(rng.random() * promoTypes.length)];
      factors.push({
        name: promoName,
        impact: promoImpact,
        isActive: true,
        description: 'Promotional pricing to drive bookings',
        type: 'decrease'
      });
      totalImpact -= promoImpact;
    }

    // Apply market randomness with realistic bounds
    const marketRandomness = (rng.random() - 0.5) * 6; // -3% to +3% random variation
    totalImpact += marketRandomness;
    
    // Ensure total impact stays within realistic bounds (-25% to +40%)
    totalImpact = Math.max(-25, Math.min(40, totalImpact));
    
    // Calculate final price
    currentPrice = Math.round(product.basePrice * (1 + totalImpact / 100));
    currentPrice = Math.max(product.minPrice, Math.min(product.maxPrice, currentPrice));

    const priceChange = ((currentPrice - product.basePrice) / product.basePrice) * 100;

    // Generate price history based on time range
    const priceHistory = [];
    const periods = timeRange === 'day' ? 24 : timeRange === 'week' ? 7 : 30;
    
    for (let i = periods - 1; i >= 0; i--) {
      const time = new Date();
      if (timeRange === 'day') {
        time.setHours(time.getHours() - i);
      } else if (timeRange === 'week') {
        time.setDate(time.getDate() - i);
      } else {
        time.setDate(time.getDate() - i);
      }
      
      // Simulate price variations with weather and demand patterns
      let historicalPrice = product.basePrice;
      
      // Add weather-based variations
      if (currentWeather === 'sunny' && (product.name.includes('Beach') || product.name.includes('Rooftop'))) {
        historicalPrice *= (1.15 + rng.random() * 0.1);
      } else if (currentWeather === 'rainy') {
        historicalPrice *= (0.85 + rng.random() * 0.1);
      }
      
      // Add realistic time-based patterns
      if (timeRange === 'day') {
        const hour = time.getHours();
        const dayOfWeek = time.getDay(); // 0 = Sunday
        
        // Peak hours for different venue types
        if (product.name.includes('Trampoline')) {
          if ((hour >= 16 && hour <= 20) || (hour >= 10 && hour <= 14 && (dayOfWeek === 0 || dayOfWeek === 6))) {
            historicalPrice *= 1.15; // After school/weekend boost
          }
        } else if (product.name.includes('Tennis') || product.name.includes('Padel')) {
          if ((hour >= 17 && hour <= 21) || (hour >= 8 && hour <= 11 && (dayOfWeek === 0 || dayOfWeek === 6))) {
            historicalPrice *= 1.12; // Evening/weekend premium
          }
        } else if (product.name.includes('Football')) {
          if ((hour >= 18 && hour <= 22) || (dayOfWeek === 0 || dayOfWeek === 6)) {
            historicalPrice *= 1.18; // Evening/weekend high demand
          }
        } else if (product.name.includes('Rooftop')) {
          if ((hour >= 19 && hour <= 23) || (hour >= 12 && hour <= 16 && (dayOfWeek === 0 || dayOfWeek === 6))) {
            historicalPrice *= 1.25; // Evening events/weekend celebrations
          }
        }
        
        // Off-peak discounts (early morning/late night)
        if (hour >= 6 && hour <= 8) {
          historicalPrice *= 0.95;
        } else if (hour >= 22) {
          historicalPrice *= 0.9;
        }
      } else if (timeRange === 'week') {
        const dayOfWeek = time.getDay();
        // Weekend premium
        if (dayOfWeek === 0 || dayOfWeek === 6) {
          historicalPrice *= 1.15;
        }
        // Weekday discounts
        else if (dayOfWeek >= 1 && dayOfWeek <= 3) {
          historicalPrice *= 0.92;
        }
      }
      
      // Add realistic market variation (smaller range)
      historicalPrice += (rng.random() - 0.5) * product.basePrice * 0.1; // ±5% variation
      
      const finalPrice = Math.max(product.minPrice, Math.min(product.maxPrice, Math.round(historicalPrice)));
      const activeFactors = factors.filter(f => f.isActive).slice(0, Math.floor(rng.random() * 3) + 1);
      
      priceHistory.push({
        time: timeRange === 'day' 
          ? time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          : time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        price: finalPrice,
        factors: activeFactors.map(f => f.name)
      });
    }

    return {
      id: product.id,
      name: product.name,
      basePrice: product.basePrice,
      currentPrice,
      minPrice: product.minPrice,
      maxPrice: product.maxPrice,
      priceChange,
      factors,
      priceHistory
    };
  });

  // Calculate global metrics
  const globalPriceChange = products.reduce((sum, p) => sum + p.priceChange, 0) / products.length;
  
  // More realistic revenue lift calculation with venue-specific booking patterns
  const totalRevenueLift = products.reduce((sum, p) => {
    const priceDifference = p.currentPrice - p.basePrice;
    // Realistic booking numbers based on venue type
    let dailyBookings;
    if (p.name.includes('Trampoline')) dailyBookings = Math.floor(rng.random() * 12 + 8); // 8-20 sessions
    else if (p.name.includes('Tennis') || p.name.includes('Padel')) dailyBookings = Math.floor(rng.random() * 8 + 6); // 6-14 bookings
    else if (p.name.includes('Football')) dailyBookings = Math.floor(rng.random() * 4 + 3); // 3-7 bookings
    else if (p.name.includes('Rooftop')) dailyBookings = Math.floor(rng.random() * 3 + 2); // 2-5 events
    else dailyBookings = Math.floor(rng.random() * 6 + 3); // 3-9 default
    
    const lift = priceDifference * dailyBookings;
    return sum + lift;
  }, 0);
  // Get unique factor types that are currently active
  const uniqueFactorTypes = new Set();
  const activeFactorDetails: { name: string; type: 'increase' | 'decrease' }[] = [];
  
  products.forEach(p => {
    p.factors.filter(f => f.isActive).forEach(factor => {
      if (!uniqueFactorTypes.has(factor.name)) {
        uniqueFactorTypes.add(factor.name);
        activeFactorDetails.push({
          name: factor.name,
          type: factor.type
        });
      }
    });
  });
  
  const activePricingEvents = uniqueFactorTypes.size;

  return {
    globalPriceChange,
    totalRevenueLift,
    activePricingEvents,
    activeFactorDetails,
    products,
    weatherCondition: currentWeather,
    currentDemand,
    isHoliday,
    isPeakHours
  };
};

// Helper function to generate price history for different time ranges while keeping base conditions stable
export const generatePriceHistory = (
  product: { id: string; name: string; basePrice: number; minPrice: number; maxPrice: number }, 
  timeRange: 'day' | 'week' | 'month',
  baseData: DynamicPricingDashboard
) => {
  // Create seeded random for consistency  
  const seedMap = { 'day': 12345, 'week': 67890, 'month': 54321 };
  const rng = new SeededRandom(seedMap[timeRange]);
  const priceHistory = [];
  const periods = timeRange === 'day' ? 24 : timeRange === 'week' ? 7 : 30;
  
  for (let i = periods - 1; i >= 0; i--) {
    const time = new Date();
    if (timeRange === 'day') {
      time.setHours(time.getHours() - i);
    } else if (timeRange === 'week') {
      time.setDate(time.getDate() - i);
    } else {
      time.setDate(time.getDate() - i);
    }
    
    // Use same weather conditions from base data for consistency
    let historicalPrice = product.basePrice;
    
    // Add weather-based variations using base conditions
    if (baseData.weatherCondition === 'sunny' && (product.name.includes('Beach') || product.name.includes('Rooftop'))) {
      historicalPrice *= (1.15 + rng.random() * 0.1);
    } else if (baseData.weatherCondition === 'rainy') {
      historicalPrice *= (0.85 + rng.random() * 0.1);
    }
    
    // Add time-based patterns (same logic as main function)
    if (timeRange === 'day') {
      const hour = time.getHours();
      const dayOfWeek = time.getDay();
      
      if (product.name.includes('Trampoline')) {
        if ((hour >= 16 && hour <= 20) || (hour >= 10 && hour <= 14 && (dayOfWeek === 0 || dayOfWeek === 6))) {
          historicalPrice *= 1.15;
        }
      } else if (product.name.includes('Tennis') || product.name.includes('Padel')) {
        if ((hour >= 17 && hour <= 21) || (hour >= 8 && hour <= 11 && (dayOfWeek === 0 || dayOfWeek === 6))) {
          historicalPrice *= 1.12;
        }
      } else if (product.name.includes('Football')) {
        if ((hour >= 18 && hour <= 22) || (dayOfWeek === 0 || dayOfWeek === 6)) {
          historicalPrice *= 1.18;
        }
      } else if (product.name.includes('Rooftop')) {
        if ((hour >= 19 && hour <= 23) || (hour >= 12 && hour <= 16 && (dayOfWeek === 0 || dayOfWeek === 6))) {
          historicalPrice *= 1.25;
        }
      }
      
      if (hour >= 6 && hour <= 8) {
        historicalPrice *= 0.95;
      } else if (hour >= 22) {
        historicalPrice *= 0.9;
      }
    } else if (timeRange === 'week') {
      const dayOfWeek = time.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        historicalPrice *= 1.15;
      } else if (dayOfWeek >= 1 && dayOfWeek <= 3) {
        historicalPrice *= 0.92;
      }
    }
    
    // Add realistic market variation
    historicalPrice += (rng.random() - 0.5) * product.basePrice * 0.1;
    
    const finalPrice = Math.max(product.minPrice, Math.min(product.maxPrice, Math.round(historicalPrice)));
    
    priceHistory.push({
      time: timeRange === 'day' 
        ? time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        : time.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: finalPrice,
      factors: [] // Can be empty for this helper
    });
  }
  
  return priceHistory;
};

export type { DynamicPricingDashboard, ProductPricing, PricingFactor };