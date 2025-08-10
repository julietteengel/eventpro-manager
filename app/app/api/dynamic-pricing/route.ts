import { NextRequest, NextResponse } from 'next/server';
import { mockEvents } from '@/lib/mockData';

export const dynamic = 'force-dynamic';

// Simulação de armazenamento em memória (em produção, use um banco de dados)
const dynamicPricingData: Record<string, any> = {};

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Log the received data to console
    console.log('🎯 Dynamic Pricing Data Received:');
    console.log('=====================================');
    console.log('Event Name:', data.eventName);
    console.log('Event Location:', data.eventLocation);
    console.log('Peak Hours:', data.peakHours);
    console.log('Dynamic Factors:', data.dynamicFactors);
    console.log('Timestamp:', data.timestamp);
    console.log('=====================================');
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Encontrar o evento pelo nome
    const event = mockEvents.find(e => e.name === data.eventName);
    if (!event) {
      return NextResponse.json({
        success: false,
        message: 'Event not found'
      }, { status: 404 });
    }

    // Calcular preço dinâmico baseado nos fatores
    const basePrice = event.price;
    let dynamicPrice = basePrice;
    
    // Aplicar fatores dinâmicos habilitados
    const enabledFactors = data.dynamicFactors.filter((factor: any) => factor.enabled);
    let totalMultiplier = 1.0;
    
    enabledFactors.forEach((factor: any) => {
      const value = parseFloat(factor.value.replace('%', '')) / 100;
      if (factor.type === 'increase') {
        totalMultiplier += value;
      } else {
        totalMultiplier -= Math.abs(value);
      }
    });
    
    // Aplicar o multiplicador total
    dynamicPrice = basePrice * totalMultiplier;
    
    // Garantir que o preço não seja negativo
    if (dynamicPrice < 0) {
      dynamicPrice = basePrice * 0.1; // Preço mínimo de 10% do valor base
    }
    
    // Arredondar para 2 casas decimais
    dynamicPrice = Math.round(dynamicPrice * 100) / 100;
    
    // Armazenar os dados de preço dinâmico
    const pricingInfo = {
      eventId: event.id,
      eventName: data.eventName,
      basePrice,
      currentDynamicPrice: dynamicPrice,
      factors: {
        eventLocation: data.eventLocation,
        peakHours: data.peakHours,
        enabledFactors: enabledFactors.map((f: any) => ({
          name: f.name,
          value: f.value,
          description: f.description
        }))
      },
      recommendedPricing: {
        basePrice,
        totalMultiplier,
        activeFactorsCount: enabledFactors.length,
        dynamicFactors: data.dynamicFactors
      },
      timestamp: data.timestamp
    };
    
    dynamicPricingData[event.id] = pricingInfo;
    
    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Dynamic pricing configuration saved successfully!',
      data: pricingInfo
    }, { status: 200 });
    
  } catch (error) {
    console.error('Error processing dynamic pricing data:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to process dynamic pricing configuration',
      error: 'Internal server error'
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get('eventId');
    
    if (!eventId) {
      return NextResponse.json({
        success: false,
        message: 'Event ID is required'
      }, { status: 400 });
    }
    
    const pricingData = dynamicPricingData[eventId];
    const event = mockEvents.find(e => e.id === eventId);
    
    if (!event) {
      return NextResponse.json({
        success: false,
        message: 'Event not found'
      }, { status: 404 });
    }
    
    if (!pricingData) {
      // Verificar se o evento tem preço dinâmico mockado
      if (event.currentDynamicPrice && event.priceFactors) {
        return NextResponse.json({
          success: true,
          data: {
            eventId,
            basePrice: event.price,
            currentDynamicPrice: event.currentDynamicPrice,
            hasDynamicPricing: true,
            factors: {
              salesPace: event.priceFactors.salesPace,
              demand: event.priceFactors.demandLevel,
              peakHour: event.priceFactors.peakHours,
              weekendHoliday: event.priceFactors.specialFactors?.join(', ') || 'N/A',
              weather: event.priceFactors.weatherImpact
            },
            priceFactors: event.priceFactors,
            isMocked: true
          }
        });
      }
      
      // Se não há dados de preço dinâmico, retornar o preço base
      return NextResponse.json({
        success: true,
        data: {
          eventId,
          basePrice: event.price,
          currentDynamicPrice: event.price,
          hasDynamicPricing: false
        }
      });
    }
    
    return NextResponse.json({
      success: true,
      data: {
        ...pricingData,
        hasDynamicPricing: true,
        isMocked: false
      }
    });
    
  } catch (error) {
    console.error('Error fetching dynamic pricing data:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch dynamic pricing data',
      error: 'Internal server error'
    }, { status: 500 });
  }
}