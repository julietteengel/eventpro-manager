interface PricingFactor {
  name: string;
  impact: number; // percentage impact
  isActive: boolean;
  description: string;
  type: 'increase' | 'decrease';
}

interface EventProfile {
  audience: 'families' | 'young_adults' | 'professionals' | 'seniors' | 'students' | 'mixed';
  venue_type: 'indoor' | 'outdoor' | 'hybrid';
  peak_days: string[]; // ['friday', 'saturday']
  peak_hours: string[]; // ['18-22', '14-18']
  event_category: 'music' | 'cultural' | 'business' | 'sports' | 'family' | 'educational';
  neighborhood_appeal: 'local' | 'citywide' | 'regional';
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
  location: string;
  date?: Date;
  profile?: EventProfile;
  eventAnalysis?: {
    insights: string[];
    recommendation: string;
    confidence: 'high' | 'medium' | 'low';
  };
}

interface AIAnalysisSummary {
  eventProfile: EventProfile;
  keyInsights: string[];
  pricingRationale: string;
  confidenceLevel: 'high' | 'medium' | 'low';
}

interface DynamicPricingDashboard {
  globalPriceChange: number; // average change across all products
  totalRevenueLift: number; // additional revenue from dynamic pricing
  baselineRevenue: number; // revenue at base prices for comparison
  revenueLiftPercentage: number; // percentage change from baseline
  activePricingEvents: number;
  activeFactorDetails: Array<{ name: string; type: 'increase' | 'decrease' }>;
  products: ProductPricing[];
  weatherCondition: string;
  currentDemand: 'low' | 'medium' | 'high';
  isHoliday: boolean;
  isWeekend: boolean;
  aiAnalysis?: AIAnalysisSummary;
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
  // Adjusted seeds to generate more business-positive scenarios
  const seedMap = { 'day': 23456, 'week': 78901, 'month': 65432 };
  const rng = new SeededRandom(seedMap[timeRange]);
  // Berlin-specific weather patterns (continental climate)
  const getBerlinWeather = (): string => {
    const currentMonth = new Date().getMonth();
    
    // Seasonal weather patterns for Berlin
    let weatherOptions: string[];
    
    if (currentMonth >= 5 && currentMonth <= 8) { // June-September (Summer)
      weatherOptions = ['sunny', 'sunny', 'cloudy', 'rainy']; // More sun in summer
    } else if (currentMonth >= 2 && currentMonth <= 4) { // March-May (Spring)
      weatherOptions = ['cloudy', 'rainy', 'sunny', 'cloudy']; // Variable spring
    } else if (currentMonth >= 9 && currentMonth <= 10) { // October-November (Fall)
      weatherOptions = ['cloudy', 'rainy', 'cloudy', 'stormy']; // Wet fall
    } else { // December-February (Winter)
      weatherOptions = ['cloudy', 'cloudy', 'stormy', 'rainy']; // Gray winter
    }
    
    return weatherOptions[Math.floor(rng.random() * weatherOptions.length)];
  };
  
  const currentWeather = getBerlinWeather();
  
  // Weight demand distribution toward positive outcomes for business value demonstration
  const demandRand = rng.random();
  const currentDemand = demandRand > 0.5 ? 'high' : demandRand > 0.25 ? 'medium' : 'low'; // 50% high, 25% medium, 25% low
  
  // Check actual day of week and time for realistic conditions
  const today = new Date();
  const isWeekend = today.getDay() === 0 || today.getDay() === 6; // Sunday = 0, Saturday = 6
  const currentHour = today.getHours();
  
  // Simple holiday detection (could be expanded with real holiday data)
  const isHoliday = rng.random() > 0.95; // Keep some randomness for demo purposes
  
  // Function to check if current time is peak for a specific event profile
  const isProfilePeakTime = (profile: EventProfile, eventDate: Date = today): boolean => {
    const eventDay = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][eventDate.getDay()];
    const eventHour = eventDate.getHours();
    
    // Check if it's a peak day for this profile
    const isPeakDay = profile.peak_days.includes(eventDay);
    
    // Check if it's a peak hour for this profile
    const isPeakHour = profile.peak_hours.some(range => {
      const [start, end] = range.split('-').map(Number);
      return eventHour >= start && eventHour <= end;
    });
    
    // Both day AND hour must be peak for it to be considered peak time
    return isPeakDay && isPeakHour;
  };

  // Generate events based on time range - single venue with multiple events
  const venueLocation = 'Berlin, Germany'; // Single venue location
  
  // Function to generate event profiles based on event type and LLM analysis
  const generateEventProfile = (eventName: string): EventProfile => {
    // This would normally come from LLM analysis, but we'll simulate different profiles
    const profiles: Record<string, EventProfile> = {
      'Birthday Party': {
        audience: 'families',
        venue_type: 'indoor',
        peak_days: ['saturday', 'sunday'],
        peak_hours: ['14-18', '18-22'],
        event_category: 'family',
        neighborhood_appeal: 'local'
      },
      'Corporate Meeting': {
        audience: 'professionals',
        venue_type: 'indoor',
        peak_days: ['tuesday', 'wednesday', 'thursday'],
        peak_hours: ['9-12', '14-17'],
        event_category: 'business',
        neighborhood_appeal: 'citywide'
      },
      'Workshop Training': {
        audience: 'professionals',
        venue_type: 'indoor',
        peak_days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        peak_hours: ['9-12', '14-17'],
        event_category: 'educational',
        neighborhood_appeal: 'regional'
      },
      'Conference Event': {
        audience: 'professionals',
        venue_type: 'hybrid',
        peak_days: ['tuesday', 'wednesday', 'thursday'],
        peak_hours: ['8-12', '13-18'],
        event_category: 'business',
        neighborhood_appeal: 'regional'
      },
      'Wedding Reception': {
        audience: 'mixed',
        venue_type: 'indoor',
        peak_days: ['friday', 'saturday'],
        peak_hours: ['18-22', '19-23'],
        event_category: 'family',
        neighborhood_appeal: 'local'
      },
      'Product Launch': {
        audience: 'professionals',
        venue_type: 'hybrid',
        peak_days: ['tuesday', 'wednesday', 'thursday'],
        peak_hours: ['18-21'],
        event_category: 'business',
        neighborhood_appeal: 'citywide'
      },
      'Team Building': {
        audience: 'professionals',
        venue_type: 'outdoor',
        peak_days: ['friday', 'saturday'],
        peak_hours: ['14-18'],
        event_category: 'business',
        neighborhood_appeal: 'local'
      },
      'Networking Event': {
        audience: 'young_adults',
        venue_type: 'indoor',
        peak_days: ['wednesday', 'thursday', 'friday'],
        peak_hours: ['18-22'],
        event_category: 'business',
        neighborhood_appeal: 'citywide'
      }
    };

    // Extract base event name (remove date part)
    const baseName = eventName.split(' - ')[0];
    return profiles[baseName] || profiles['Corporate Meeting']; // fallback
  };

  // Function to calculate intelligent factor weights based on event profile
  const calculateFactorWeights = (profile: EventProfile, factor: PricingFactor, currentTime: Date): number => {
    let weightMultiplier = 1.0;
    
    // Day of week impact based on profile
    const currentDay = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][currentTime.getDay()];
    const isPeakDay = profile.peak_days.includes(currentDay);
    
    // Hour impact based on profile
    const currentHour = currentTime.getHours();
    const isPeakHour = profile.peak_hours.some(range => {
      const [start, end] = range.split('-').map(Number);
      return currentHour >= start && currentHour <= end;
    });

    // Weather factor weights based on venue type
    if (factor.name.includes('Weather')) {
      if (profile.venue_type === 'outdoor') {
        weightMultiplier *= 2.0; // Weather matters much more for outdoor events
      } else if (profile.venue_type === 'indoor') {
        weightMultiplier *= 0.5; // Weather matters less for indoor events
      } else { // hybrid
        weightMultiplier *= 1.2;
      }
    }

    // Peak hours factor weights
    if (factor.name.includes('Peak Hours') || factor.name.includes('Off-Peak')) {
      if (isPeakHour && isPeakDay) {
        weightMultiplier *= 1.5; // Strong peak effect
      } else if (isPeakHour || isPeakDay) {
        weightMultiplier *= 1.2; // Moderate peak effect
      } else {
        weightMultiplier *= 0.8; // Off-peak discount
      }
    }

    // Demand factor weights based on audience
    if (factor.name.includes('Demand')) {
      switch (profile.audience) {
        case 'families':
          if (currentDay === 'saturday' || currentDay === 'sunday') {
            weightMultiplier *= 1.3; // Families prefer weekends
          }
          break;
        case 'professionals':
          if (['tuesday', 'wednesday', 'thursday'].includes(currentDay)) {
            weightMultiplier *= 1.2; // Business events prefer mid-week
          }
          break;
        case 'young_adults':
          if (['friday', 'saturday'].includes(currentDay)) {
            weightMultiplier *= 1.4; // Young adults prefer weekend nights
          }
          break;
        case 'students':
          if (currentDay === 'wednesday') {
            weightMultiplier *= 0.7; // Student discounts mid-week
          }
          break;
      }
    }

    // Seasonal factors based on event category
    if (factor.name.includes('Season')) {
      const month = currentTime.getMonth();
      if (profile.event_category === 'family' && (month >= 5 && month <= 8)) {
        weightMultiplier *= 1.3; // Family events peak in summer
      } else if (profile.event_category === 'business' && (month >= 8 && month <= 11)) {
        weightMultiplier *= 1.2; // Business events peak in fall
      }
    }

    // Location-based factors
    if (factor.name.includes('Premium Positioning')) {
      if (profile.neighborhood_appeal === 'regional') {
        weightMultiplier *= 1.2; // Regional events can command premium
      } else if (profile.neighborhood_appeal === 'local') {
        weightMultiplier *= 0.9; // Local events more price sensitive
      }
    }

    return weightMultiplier;
  };

  // Generate event-specific AI analysis
  const generateEventAnalysis = (event: any, factors: PricingFactor[], currentPrice: number) => {
    const activeFactors = factors.filter(f => f.isActive);
    const profile = event.profile;
    
    if (!profile) {
      return {
        insights: ['Event profile not available for detailed analysis'],
        recommendation: 'Using standard pricing model',
        confidence: 'low' as const
      };
    }

    const insights = [];
    const totalImpact = activeFactors.reduce((sum, f) => sum + (f.type === 'increase' ? f.impact : -f.impact), 0);
    const priceDirection = totalImpact > 0 ? 'increased' : totalImpact < 0 ? 'decreased' : 'maintained';
    
    // Analysis based on event type and factors
    insights.push(`📈 Price ${priceDirection} by ${Math.abs(totalImpact).toFixed(1)}% due to ${activeFactors.length} active factors`);
    
    if (profile.audience === 'professionals') {
      insights.push('💼 Professional audience: Higher willingness to pay, optimal for weekday business hours');
    } else if (profile.audience === 'families') {
      insights.push('👨‍👩‍👧‍👦 Family event: Price-sensitive audience, weekend scheduling preferred');
    } else if (profile.audience === 'young_adults') {
      insights.push('🎉 Young adult target: Evening events perform better, moderate price sensitivity');
    }
    
    if (profile.venue_type === 'outdoor') {
      insights.push('🌤️ Outdoor venue: Weather has 2x impact on demand and pricing');
    } else if (profile.venue_type === 'indoor') {
      insights.push('🏢 Indoor venue: Weather-protected, stable pricing conditions');
    }
    
    const peakMatch = profile.peak_days.some(day => {
      const today = new Date();
      const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
      return dayNames[today.getDay()] === day;
    });
    
    if (peakMatch) {
      insights.push('⏰ Peak day detected: Optimal timing for maximum revenue');
    }

    // Generate recommendation
    let recommendation = '';
    if (totalImpact > 20) {
      recommendation = `Strong market conditions support premium pricing at $${currentPrice}. Consider maintaining this level.`;
    } else if (totalImpact > 0) {
      recommendation = `Moderate demand allows for ${totalImpact.toFixed(1)}% price increase to $${currentPrice}. Monitor booking rate.`;
    } else if (totalImpact < -10) {
      recommendation = `Market conditions require discounting to $${currentPrice} to maintain competitiveness.`;
    } else {
      recommendation = `Stable conditions at $${currentPrice}. Standard pricing strategy applies.`;
    }

    return {
      insights,
      recommendation,
      confidence: activeFactors.length >= 3 ? 'high' : activeFactors.length >= 1 ? 'medium' : 'low' as const
    };
  };

  const generateEventsForTimeRange = (range: 'day' | 'week' | 'month') => {
    const events = [];
    const eventTypes = [
      { name: 'Corporate Meeting', basePrice: 120, minPrice: 80, maxPrice: 200 },
      { name: 'Birthday Party', basePrice: 85, minPrice: 60, maxPrice: 150 },
      { name: 'Workshop Training', basePrice: 95, minPrice: 70, maxPrice: 160 },
      { name: 'Conference Event', basePrice: 180, minPrice: 120, maxPrice: 300 },
      { name: 'Wedding Reception', basePrice: 250, minPrice: 180, maxPrice: 400 },
      { name: 'Product Launch', basePrice: 150, minPrice: 100, maxPrice: 250 },
      { name: 'Team Building', basePrice: 110, minPrice: 80, maxPrice: 180 },
      { name: 'Networking Event', basePrice: 130, minPrice: 90, maxPrice: 220 }
    ];
    
    // Use consistent master seed for all events
    const masterRng = new SeededRandom(12345);
    
    // Always generate today's events first (consistent across all views)
    const todayEventCount = Math.floor(masterRng.random() * 3 + 2); // 2-4 events
    for (let i = 0; i < todayEventCount; i++) {
      const eventType = eventTypes[Math.floor(masterRng.random() * eventTypes.length)];
      const eventDate = new Date(today);
      eventDate.setHours(9 + (i * 2)); // Spread throughout day
      
      const eventName = `${eventType.name} - ${eventDate.toLocaleDateString()}`;
      const profile = generateEventProfile(eventName);
      
      events.push({
        id: `today-${i + 1}`,
        name: eventName,
        basePrice: eventType.basePrice,
        minPrice: eventType.minPrice,
        maxPrice: eventType.maxPrice,
        location: venueLocation,
        date: eventDate,
        profile: profile
      });
    }
    
    // If week or month view, add more events
    if (range === 'week' || range === 'month') {
      const weekEventCount = Math.floor(masterRng.random() * 6 + 3); // 3-8 events
      for (let i = 0; i < weekEventCount; i++) {
        const eventType = eventTypes[Math.floor(masterRng.random() * eventTypes.length)];
        const eventDate = new Date(today);
        const daysOffset = Math.floor(masterRng.random() * 6) + 1; // 1-6 days from today
        eventDate.setDate(today.getDate() + daysOffset);
        eventDate.setHours(9 + Math.floor(masterRng.random() * 10)); // 9am-7pm
        
        const eventName = `${eventType.name} - ${eventDate.toLocaleDateString()}`;
        const profile = generateEventProfile(eventName);
        
        events.push({
          id: `week-${i + 1}`,
          name: eventName,
          basePrice: eventType.basePrice,
          minPrice: eventType.minPrice,
          maxPrice: eventType.maxPrice,
          location: venueLocation,
          date: eventDate,
          profile: profile
        });
      }
    }
    
    // If month view, add even more events
    if (range === 'month') {
      const monthEventCount = Math.floor(masterRng.random() * 20 + 10); // 10-29 events
      for (let i = 0; i < monthEventCount; i++) {
        const eventType = eventTypes[Math.floor(masterRng.random() * eventTypes.length)];
        const eventDate = new Date(today);
        const daysOffset = Math.floor(masterRng.random() * 23) + 7; // 7-29 days from today
        eventDate.setDate(today.getDate() + daysOffset);
        eventDate.setHours(9 + Math.floor(masterRng.random() * 10)); // 9am-7pm
        
        const eventName = `${eventType.name} - ${eventDate.toLocaleDateString()}`;
        const profile = generateEventProfile(eventName);
        
        events.push({
          id: `month-${i + 1}`,
          name: eventName,
          basePrice: eventType.basePrice,
          minPrice: eventType.minPrice,
          maxPrice: eventType.maxPrice,
          location: venueLocation,
          date: eventDate,
          profile: profile
        });
      }
    }
    
    // Sort events by date
    events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return events;
  };
  
  const baseProducts = generateEventsForTimeRange(timeRange);

  const products: ProductPricing[] = baseProducts.map(product => {
    const factors: PricingFactor[] = [];
    let currentPrice = product.basePrice;
    let totalImpact = 0;
    
    // Get event profile for intelligent factor weighting
    const profile = product.profile || generateEventProfile(product.name);

    // Weather factor - only add if weather has significant impact
    if (currentWeather === 'sunny') {
      const baseImpact = rng.random() * 15 + 5; // 5-20% increase
      const weatherMultiplier = calculateFactorWeights(profile, { name: 'Sunny Weather', impact: 0, isActive: true, description: '', type: 'increase' }, product.date || today);
      const factor: PricingFactor = {
        name: 'Sunny Weather',
        impact: baseImpact,
        isActive: true,
        description: profile.venue_type === 'outdoor' ? `🌞 Perfect weather drives high demand for outdoor events (2.0x impact for ${profile.audience})` : 
                     profile.venue_type === 'indoor' ? `🌞 Sunny weather has minimal impact on indoor events (0.5x impact - people already committed to indoor activities)` :
                     `🌞 Good weather moderately boosts hybrid event attendance (1.2x impact)`,
        type: 'increase'
      };
      
      // Apply intelligent weighting
      const weightedImpact = baseImpact * calculateFactorWeights(profile, factor, product.date || today);
      factor.impact = weightedImpact;
      factors.push(factor);
      totalImpact += weightedImpact;
    } else if (currentWeather === 'rainy') {
      const baseImpact = rng.random() * 12 + 8; // 8-20% decrease
      const factor: PricingFactor = {
        name: 'Rainy Weather',
        impact: baseImpact,
        isActive: true,
        description: profile.venue_type === 'outdoor' ? 'Rain significantly reduces outdoor event appeal' :
                     profile.venue_type === 'indoor' ? 'Rain may boost indoor event bookings' :
                     'Rain moderately affects hybrid event attendance',
        type: profile.venue_type === 'indoor' ? 'increase' : 'decrease'
      };
      
      const weightedImpact = baseImpact * calculateFactorWeights(profile, factor, product.date || today);
      factor.impact = weightedImpact;
      factors.push(factor);
      totalImpact += profile.venue_type === 'indoor' ? weightedImpact : -weightedImpact;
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
    } else if (currentWeather === 'stormy') {
      const impact = rng.random() * 15 + 10; // 10-25% decrease
      factors.push({
        name: 'Stormy Weather',
        impact,
        isActive: true,
        description: 'Severe weather significantly reduces demand',
        type: 'decrease'
      });
      totalImpact -= impact;
    }
    // For neutral weather (cloudy), don't add a weather factor

    // Demand factor - only add for high/low demand, medium is baseline
    if (currentDemand === 'high') {
      const baseImpact = rng.random() * 20 + 15; // 15-35% increase
      const demandDay = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][(product.date || today).getDay()];
      const demandMultiplier = calculateFactorWeights(profile, { name: 'High Demand', impact: 0, isActive: true, description: '', type: 'increase' }, product.date || today);
      
      let demandExplanation = '';
      if (profile.audience === 'families' && ['saturday', 'sunday'].includes(demandDay)) {
        demandExplanation = `📈 High family demand on ${demandDay}s (1.3x multiplier - families prefer weekends)`;
      } else if (profile.audience === 'professionals' && ['tuesday', 'wednesday', 'thursday'].includes(demandDay)) {
        demandExplanation = `📈 Business event demand peaks mid-week on ${demandDay}s (1.2x multiplier)`;
      } else if (profile.audience === 'young_adults' && ['friday', 'saturday'].includes(demandDay)) {
        demandExplanation = `📈 Young adult events see high ${demandDay} demand (1.4x multiplier - weekend preference)`;
      } else {
        demandExplanation = `📈 Standard high demand period (${demandMultiplier.toFixed(1)}x multiplier)`;
      }
      
      const factor: PricingFactor = {
        name: 'High Demand',
        impact: baseImpact,
        isActive: true,
        description: demandExplanation,
        type: 'increase'
      };
      
      const weightedImpact = baseImpact * calculateFactorWeights(profile, factor, product.date || today);
      factor.impact = weightedImpact;
      factors.push(factor);
      totalImpact += weightedImpact;
    } else if (currentDemand === 'low') {
      const impact = rng.random() * 10 + 8; // 8-18% decrease (reduced impact)
      factors.push({
        name: 'Low Demand',
        impact,
        isActive: true,
        description: 'Strategic pricing to maintain occupancy',
        type: 'decrease'
      });
      totalImpact -= impact;
    }
    // Medium demand is baseline - no factor added

    // Add intelligent audience-based factor
    const audienceDate = product.date || today;
    const audienceDay = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][audienceDate.getDay()];
    const audienceHour = audienceDate.getHours();
    
    // Check if this event is happening during its optimal time
    const isOptimalDay = profile.peak_days.includes(audienceDay);
    const isOptimalHour = profile.peak_hours.some(range => {
      const [start, end] = range.split('-').map(Number);
      return audienceHour >= start && audienceHour <= end;
    });
    
    if (isOptimalDay && isOptimalHour) {
      const baseImpact = rng.random() * 15 + 10; // 10-25% increase
      const factor: PricingFactor = {
        name: `${profile.audience === 'families' ? 'Family Peak Hours' : 
               profile.audience === 'professionals' ? 'Business Peak Hours' :
               profile.audience === 'young_adults' ? 'Young Adult Peak Time' :
               profile.audience === 'students' ? 'Student Friendly Time' :
               'Optimal Audience Time'}`,
        impact: baseImpact,
        isActive: true,
        description: profile.audience === 'families' ? `Family events peak on ${profile.peak_days.join('/')} during ${profile.peak_hours.join(' and ')}` :
                     profile.audience === 'professionals' ? `Business events peak on ${profile.peak_days.join('/')} during ${profile.peak_hours.join(' and ')}` :
                     profile.audience === 'young_adults' ? `Young adults prefer ${profile.peak_days.join('/')} during ${profile.peak_hours.join(' and ')}` :
                     `This audience prefers ${profile.peak_days.join('/')} during ${profile.peak_hours.join(' and ')}`,
        type: 'increase'
      };
      factors.push(factor);
      totalImpact += baseImpact;
    } else if (!isOptimalDay && !isOptimalHour) {
      // Off-peak discount for wrong audience timing
      const baseImpact = rng.random() * 8 + 5; // 5-13% decrease
      const factor: PricingFactor = {
        name: 'Off-Peak Audience Time',
        impact: baseImpact,
        isActive: true,
        description: `Event scheduled outside optimal ${profile.audience} preference times`,
        type: 'decrease'
      };
      factors.push(factor);
      totalImpact -= baseImpact;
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

    // Peak hours factor with intelligent explanation - use profile-specific peak time
    if (profile && isProfilePeakTime(profile, product.date)) {
      const impact = rng.random() * 15 + 8; // 8-23% increase
      const currentHourDisplay = (product.date || today).getHours();
      const currentDayDisplay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][(product.date || today).getDay()];
      
      let peakExplanation = '';
      if (profile.audience === 'families') {
        peakExplanation = `⏰ Family peak hours (${currentHourDisplay}:00 on ${currentDayDisplay} - optimal for ${profile.audience} events)`;
      } else if (profile.audience === 'professionals') {
        peakExplanation = `⏰ Business peak hours (${currentHourDisplay}:00 on ${currentDayDisplay} - prime time for ${profile.event_category} events)`;
      } else {
        peakExplanation = `⏰ Peak hours for ${profile.audience} (${currentHourDisplay}:00 on ${currentDayDisplay})`;
      }
      
      factors.push({
        name: 'Peak Hours',
        impact,
        isActive: true,
        description: peakExplanation,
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

    // Add market positioning factors (mostly positive for business value)
    if (rng.random() > 0.7) { // 30% chance to keep it realistic
      const impact = rng.random() * 6 + 2; // 2-8% adjustment
      const isCompetitive = rng.random() > 0.8; // Only 20% chance of competitive pressure
      factors.push({
        name: isCompetitive ? 'Market Competition' : 'Premium Positioning',
        impact,
        isActive: true,
        description: isCompetitive ? 'Competitive pricing to match market' : 'Premium brand positioning drives value',
        type: isCompetitive ? 'decrease' : 'increase'
      });
      totalImpact += isCompetitive ? -impact : impact;
    }
    
    // Demographics adjustment (sometimes active)
    if (rng.random() > 0.6) { // 40% chance - reduced frequency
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

    // Seasonal adjustment - only add if season has significant impact
    const currentMonth = new Date().getMonth(); // 0-11
    let seasonImpact = 0;
    let seasonType: 'increase' | 'decrease' = 'increase';
    let seasonName = 'Seasonal Factor';
    let addSeasonalFactor = false;
    
    // Outdoor activities seasonal patterns - only add if significant impact
    if (currentMonth >= 5 && currentMonth <= 8) { // June-September (Summer)
      seasonImpact = rng.random() * 12 + 8; // 8-20% increase
      seasonType = 'increase';
      seasonName = 'Summer Season';
      addSeasonalFactor = true;
    } else if (currentMonth >= 9 && currentMonth <= 10) { // October-November (Fall)
      seasonImpact = rng.random() * 6 + 4; // 4-10% decrease
      seasonType = 'decrease';
      seasonName = 'Fall Season';
      addSeasonalFactor = true;
    } else if (currentMonth >= 11 || currentMonth <= 1) { // December-February (Winter)
      // Only add factor for significant seasonal impact
      if (product.name.includes('Trampoline')) {
        seasonImpact = rng.random() * 8 + 5; // 5-13% increase (indoor activity)
        seasonType = 'increase';
        seasonName = 'Winter Indoor Boost';
        addSeasonalFactor = true;
      } else if (rng.random() > 0.4) { // 60% chance for outdoor winter impact
        seasonImpact = rng.random() * 10 + 8; // 8-18% decrease (outdoor)
        seasonType = 'decrease';
        seasonName = 'Winter Season';
        addSeasonalFactor = true;
      }
    }
    // Spring (March-May) is neutral - no seasonal factor
    
    if (addSeasonalFactor) {
      factors.push({
        name: seasonName,
        impact: seasonImpact,
        isActive: true,
        description: `${seasonName.split(' ')[0]} weather patterns affect demand`,
        type: seasonType
      });
      totalImpact += seasonType === 'increase' ? seasonImpact : -seasonImpact;
    }
    
    // Add occasional promotional factors (reduced frequency for better business case)
    if (rng.random() > 0.9) { // 10% chance - less frequent
      const promoImpact = rng.random() * 8 + 5; // 5-13% decrease (smaller impact)
      const promoTypes = ['Early Bird Special', 'Loyalty Discount', 'Last Minute Deal'];
      const promoName = promoTypes[Math.floor(rng.random() * promoTypes.length)];
      factors.push({
        name: promoName,
        impact: promoImpact,
        isActive: true,
        description: 'Strategic promotional pricing to optimize occupancy',
        type: 'decrease'
      });
      totalImpact -= promoImpact;
    }

    // Apply market randomness with slight positive bias for business value demonstration
    const marketRandomness = (rng.random() - 0.4) * 6; // -2.4% to +3.6% variation (slightly positive bias)
    totalImpact += marketRandomness;
    
    // Add small business optimization factor (dynamic pricing should generally add value)
    const optimizationBonus = rng.random() * 3; // 0-3% bonus to show system value
    totalImpact += optimizationBonus;
    
    // Ensure total impact stays within realistic bounds (-15% to +40%) - reduced negative floor
    totalImpact = Math.max(-15, Math.min(40, totalImpact));
    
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
      priceHistory,
      location: product.location,
      date: product.date,
      profile: product.profile,
      eventAnalysis: generateEventAnalysis(product, factors, currentPrice)
    };
  });

  // Calculate global metrics
  const globalPriceChange = products.reduce((sum, p) => sum + p.priceChange, 0) / products.length;
  
  // Calculate revenue with realistic booking patterns
  let totalRevenueLift = 0;
  let baselineRevenue = 0;
  
  products.forEach(p => {
    // Realistic booking numbers based on venue type
    let dailyBookings;
    if (p.name.includes('Trampoline')) dailyBookings = Math.floor(rng.random() * 12 + 8); // 8-20 sessions
    else if (p.name.includes('Tennis') || p.name.includes('Padel')) dailyBookings = Math.floor(rng.random() * 8 + 6); // 6-14 bookings
    else if (p.name.includes('Football')) dailyBookings = Math.floor(rng.random() * 4 + 3); // 3-7 bookings
    else if (p.name.includes('Rooftop')) dailyBookings = Math.floor(rng.random() * 3 + 2); // 2-5 events
    else dailyBookings = Math.floor(rng.random() * 6 + 3); // 3-9 default
    
    const baseRevenue = p.basePrice * dailyBookings;
    const currentRevenue = p.currentPrice * dailyBookings;
    
    baselineRevenue += baseRevenue;
    totalRevenueLift += (currentRevenue - baseRevenue);
  });
  
  // Calculate percentage change
  const revenueLiftPercentage = baselineRevenue > 0 ? (totalRevenueLift / baselineRevenue) * 100 : 0;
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
  
  // Debug logging
  console.log('Generated active factors:', activeFactorDetails);
  console.log('Active pricing events count:', activePricingEvents);

  // Generate comprehensive AI Analysis Summary for all event types
  const eventProfiles = products.map(p => p.profile).filter(Boolean);
  console.log('Event profiles found:', eventProfiles.length);
  
  let aiAnalysis: AIAnalysisSummary;
  
  if (eventProfiles.length > 0) {
    // Analyze the mix of event types
    const audiences = [...new Set(eventProfiles.map(p => p!.audience))];
    const venueTypes = [...new Set(eventProfiles.map(p => p!.venue_type))];
    const categories = [...new Set(eventProfiles.map(p => p!.event_category))];
    const appeals = [...new Set(eventProfiles.map(p => p!.neighborhood_appeal))];
    
    aiAnalysis = {
      eventProfile: eventProfiles[0]!, // Use first as representative
      keyInsights: [
        `🎯 Event mix: ${categories.join(', ')} events targeting ${audiences.join(', ')} audiences`,
        `📍 Venue distribution: ${venueTypes.length === 1 ? `All ${venueTypes[0]}` : `${venueTypes.join(' & ')} venues`} (affects weather sensitivity)`,
        `📅 ${eventProfiles.length} unique event profiles with different peak patterns`,
        `🌍 Market reach: ${appeals.length === 1 ? `${appeals[0]} focus` : `${appeals.join(', ')} reach`}`
      ],
      pricingRationale: eventProfiles.length === 1 
        ? `AI analyzed 1 event type: ${categories[0]} targeting ${audiences[0]}. Peak times: ${eventProfiles[0]!.peak_days.join('/')} during ${eventProfiles[0]!.peak_hours.join(' & ')}. Weather impact: ${venueTypes[0] === 'outdoor' ? 'HIGH (2x)' : venueTypes[0] === 'indoor' ? 'LOW (0.5x)' : 'MODERATE (1.2x)'}.`
        : `AI analyzed ${eventProfiles.length} different event types with varied audience preferences. Mixed venue types (${venueTypes.join(', ')}) create different weather sensitivities. Each event uses optimized pricing based on its specific audience patterns and venue characteristics.`,
      confidenceLevel: 'high'
    };
  } else {
    aiAnalysis = {
      eventProfile: {
        audience: 'mixed',
        venue_type: 'indoor',
        peak_days: ['friday', 'saturday'],
        peak_hours: ['18-22'],
        event_category: 'business',
        neighborhood_appeal: 'local'
      },
      keyInsights: ['No specific profile detected'],
      pricingRationale: 'Using default pricing model',
      confidenceLevel: 'low'
    };
  }

  return {
    globalPriceChange,
    totalRevenueLift,
    baselineRevenue,
    revenueLiftPercentage,
    activePricingEvents,
    activeFactorDetails,
    products,
    weatherCondition: currentWeather,
    currentDemand,
    isHoliday,
    isWeekend,
    aiAnalysis
  };
};

// Helper function to generate price history for different time ranges while keeping base conditions stable
export const generatePriceHistory = (
  product: { id: string; name: string; basePrice: number; minPrice: number; maxPrice: number }, 
  timeRange: 'day' | 'week' | 'month',
  baseData: DynamicPricingDashboard
) => {
  // Create seeded random for consistency  
  const seedMap = { 'day': 23456, 'week': 78901, 'month': 65432 };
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