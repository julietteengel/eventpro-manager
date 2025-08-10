import mongoose from 'mongoose';
import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';
import { calculateDynamicPrice, PriceCalculationResult } from '../../sdk/calculateDynamicPrice.js';

interface PriceUpdateResult {
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  priceChanged: boolean;
  adjustmentDetails: {
    originalPrice: number;
    finalPrice: number;
    totalAdjustmentValue: number;
    totalAdjustmentPercent: number;
    appliedMultipliers: any;
  };
  lastUpdated: Date;
}

class PricingPipeline {
  private static instance: PricingPipeline;
  private isRunning: boolean = false;

  static getInstance(): PricingPipeline {
    if (!PricingPipeline.instance) {
      PricingPipeline.instance = new PricingPipeline();
    }
    return PricingPipeline.instance;
  }

  async runPriceUpdatePipeline(): Promise<PriceUpdateResult[]> {
    if (this.isRunning) {
      console.log('⚠️ Pipeline já está em execução. Aguarde...');
      return [];
    }

    this.isRunning = true;
    console.log('🚀 Iniciando Pipeline de Atualização de Preços...');
    console.log(`📅 Data/Hora: ${new Date().toLocaleString('pt-BR')}`);
    console.log('─'.repeat(60));

    try {
      await connectDB();

      // Buscar todos os produtos
      const products = await Product.find({});
      console.log(`📦 Encontrados ${products.length} produtos para verificação`);

      const updateResults: PriceUpdateResult[] = [];
      let updatedCount = 0;
      let noChangeCount = 0;

      for (const product of products) {
        console.log(`\n🔍 Verificando produto: ${product.name}`);
        console.log(`   💰 Preço atual: R$${product.current_price}`);

        try {
          // Calcular novo preço usando o SDK de dynamic pricing
          const priceResult = await calculateDynamicPrice({
            product: product,
            reservationDate: new Date(),
            currentDate: new Date(),
            userGender: 'male', // Valor padrão - em produção viria do contexto
            location: {
              city: 'São Paulo',
              state: 'SP',
              country: 'BR'
            },
            ticketsSold: Math.max(0, product.stock - this.calculateCurrentDemand(product.stock)),
            totalCapacity: product.stock
          });

          const newPrice = Math.round(priceResult.finalPrice * 100) / 100; // Arredondar para 2 casas decimais
          const priceChanged = Math.abs(newPrice - product.current_price) > 0.01; // Diferença mínima de 1 centavo

          const updateResult: PriceUpdateResult = {
            productId: product._id as string,
            productName: product.name,
            oldPrice: product.current_price,
            newPrice: newPrice,
            priceChanged: priceChanged,
            adjustmentDetails: {
              originalPrice: priceResult.originalPrice,
              finalPrice: priceResult.finalPrice,
              totalAdjustmentValue: priceResult.totalAdjustmentValue,
              totalAdjustmentPercent: priceResult.totalAdjustmentPercent,
              appliedMultipliers: priceResult.appliedMultipliers
            },
            lastUpdated: new Date()
          };

          updateResults.push(updateResult);

          if (priceChanged) {
            // Atualizar o preço no banco de dados
            await Product.findByIdAndUpdate(
              product._id,
              {
                current_price: newPrice,
                updatedAt: new Date()
              }
            );

            console.log(`   ✅ Preço atualizado: R$${product.current_price} → R$${newPrice}`);
            console.log(`   📊 Ajuste total: ${priceResult.totalAdjustmentPercent.toFixed(2)}%`);
            console.log(`   🔧 Multiplicadores aplicados:`, Object.keys(priceResult.appliedMultipliers).join(', '));
            updatedCount++;
          } else {
            console.log(`   ℹ️ Preço mantido: R$${product.current_price}`);
            noChangeCount++;
          }

        } catch (error) {
          console.error(`   ❌ Erro ao processar produto ${product.name}:`, error);
          // Adicionar resultado com erro
          updateResults.push({
            productId: product._id as string,
            productName: product.name,
            oldPrice: product.current_price,
            newPrice: product.current_price,
            priceChanged: false,
            adjustmentDetails: {
              originalPrice: product.base_price,
              finalPrice: product.current_price,
              totalAdjustmentValue: 0,
              totalAdjustmentPercent: 0,
              appliedMultipliers: {}
            },
            lastUpdated: new Date()
          });
        }
      }

      console.log('\n' + '='.repeat(60));
      console.log('📊 RESUMO DA EXECUÇÃO DO PIPELINE');
      console.log('='.repeat(60));
      console.log(`✅ Produtos processados: ${products.length}`);
      console.log(`🔄 Preços atualizados: ${updatedCount}`);
      console.log(`➖ Preços mantidos: ${noChangeCount}`);
      console.log(`❌ Erros: ${updateResults.filter(r => Object.keys(r.adjustmentDetails.appliedMultipliers).length === 0 && r.adjustmentDetails.totalAdjustmentValue === 0 && !r.priceChanged).length}`);
      console.log(`⏰ Finalizado em: ${new Date().toLocaleString('pt-BR')}`);

      return updateResults;

    } catch (error) {
      console.error('❌ Erro no pipeline de atualização de preços:', error);
      throw error;
    } finally {
      this.isRunning = false;
      await mongoose.connection.close();
      console.log('🔌 Conexão com banco de dados fechada');
    }
  }

  private calculateCurrentDemand(stock: number): number {
    // Simula demanda baseada no estoque
    // Quanto menor o estoque, maior a demanda
    if (stock <= 2) return 90; // Alta demanda
    if (stock <= 5) return 60; // Média demanda
    if (stock <= 10) return 30; // Baixa demanda
    return 10; // Demanda mínima
  }

  private isHoliday(date: Date): boolean {
    // Lista simples de feriados brasileiros (pode ser expandida)
    const holidays = [
      '01-01', // Ano Novo
      '04-21', // Tiradentes
      '05-01', // Dia do Trabalho
      '09-07', // Independência do Brasil
      '10-12', // Nossa Senhora Aparecida
      '11-02', // Finados
      '11-15', // Proclamação da República
      '12-25'  // Natal
    ];

    const dateString = `${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    return holidays.includes(dateString);
  }

  async schedulePeriodicUpdates(intervalMinutes: number = 30): Promise<void> {
    console.log(`⏰ Agendando execução automática a cada ${intervalMinutes} minutos`);

    setInterval(async () => {
      console.log(`\n🔄 Execução automática iniciada - ${new Date().toLocaleString('pt-BR')}`);
      try {
        await this.runPriceUpdatePipeline();
      } catch (error) {
        console.error('❌ Erro na execução automática:', error);
      }
    }, intervalMinutes * 60 * 1000);
  }
}

// Função para execução manual
export async function runPriceUpdatePipeline(): Promise<PriceUpdateResult[]> {
  const pipeline = PricingPipeline.getInstance();
  return await pipeline.runPriceUpdatePipeline();
}

// Função para agendar execuções automáticas
export async function schedulePriceUpdates(intervalMinutes: number = 30): Promise<void> {
  const pipeline = PricingPipeline.getInstance();
  await pipeline.schedulePeriodicUpdates(intervalMinutes);
}

// Execução direta se este arquivo for executado
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (process.argv[1] === __filename) {
  runPriceUpdatePipeline()
    .then((results) => {
      console.log(`✅ Pipeline executado com sucesso! ${results.length} produtos processados.`);
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Erro na execução do pipeline:', error);
      process.exit(1);
    });
}
