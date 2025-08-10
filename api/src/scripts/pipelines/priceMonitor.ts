import mongoose from 'mongoose';
import { Product } from '../../models/Product.js';
import connectDB from '../../config/database.js';

interface PriceHistoryEntry {
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  changePercent: number;
  timestamp: Date;
  reason: string;
}

interface PriceMonitoringReport {
  totalProducts: number;
  productsWithChanges: number;
  averagePriceChange: number;
  biggestIncrease: PriceHistoryEntry | null;
  biggestDecrease: PriceHistoryEntry | null;
  priceStabilityScore: number;
  generatedAt: Date;
}

class PriceMonitor {
  private priceHistory: PriceHistoryEntry[] = [];

  async generateReport(): Promise<PriceMonitoringReport> {
    console.log('📊 Gerando relatório de monitoramento de preços...');

    try {
      await connectDB();

      const products = await Product.find({});
      const productsWithChanges = products.filter(p =>
        Math.abs(p.current_price - p.base_price) > 0.01
      );

      const priceChanges = productsWithChanges.map(product => {
        const changePercent = ((product.current_price - product.base_price) / product.base_price) * 100;
        return {
          productId: product._id as string,
          productName: product.name,
          oldPrice: product.base_price,
          newPrice: product.current_price,
          changePercent: changePercent,
          timestamp: product.updatedAt || new Date(),
          reason: this.detectChangeReason(product)
        };
      });

      const averagePriceChange = priceChanges.length > 0
        ? priceChanges.reduce((sum, change) => sum + change.changePercent, 0) / priceChanges.length
        : 0;

      const biggestIncrease = priceChanges.length > 0
        ? priceChanges.reduce((max, change) =>
            change.changePercent > (max?.changePercent || -Infinity) ? change : max
          )
        : null;

      const biggestDecrease = priceChanges.length > 0
        ? priceChanges.reduce((min, change) =>
            change.changePercent < (min?.changePercent || Infinity) ? change : min
          )
        : null;

      // Score de estabilidade: produtos sem mudanças significativas (>5%)
      const stableProducts = products.filter(p =>
        Math.abs(((p.current_price - p.base_price) / p.base_price) * 100) <= 5
      );
      const priceStabilityScore = (stableProducts.length / products.length) * 100;

      const report: PriceMonitoringReport = {
        totalProducts: products.length,
        productsWithChanges: productsWithChanges.length,
        averagePriceChange: averagePriceChange,
        biggestIncrease: biggestIncrease,
        biggestDecrease: biggestDecrease,
        priceStabilityScore: priceStabilityScore,
        generatedAt: new Date()
      };

      this.printReport(report);
      return report;

    } catch (error) {
      console.error('❌ Erro ao gerar relatório:', error);
      throw error;
    } finally {
      await mongoose.connection.close();
    }
  }

  private detectChangeReason(product: any): string {
    // Analisa as configurações do produto para determinar a provável causa da mudança
    const settings = product.price_setting;
    const reasons = [];

    if (settings.weather && settings.weather.value > 0) {
      reasons.push('clima');
    }
    if (settings.demand && settings.demand.value > 0) {
      reasons.push('demanda');
    }
    if (settings.holidays && settings.holidays.value > 0) {
      reasons.push('feriados');
    }
    if (settings.gender && settings.gender.value > 0) {
      reasons.push('gênero');
    }
    if (settings.is_peak_hours_enabled) {
      reasons.push('horário de pico');
    }
    if (settings.is_time_enabled) {
      reasons.push('configuração de tempo');
    }
    if (settings.is_season_enabled) {
      reasons.push('sazonalidade');
    }

    return reasons.length > 0 ? reasons.join(', ') : 'configuração padrão';
  }

  private printReport(report: PriceMonitoringReport): void {
    console.log('\n' + '='.repeat(70));
    console.log('📊 RELATÓRIO DE MONITORAMENTO DE PREÇOS');
    console.log('='.repeat(70));
    console.log(`📅 Gerado em: ${report.generatedAt.toLocaleString('pt-BR')}`);
    console.log('─'.repeat(70));

    console.log('📈 ESTATÍSTICAS GERAIS:');
    console.log(`   📦 Total de produtos: ${report.totalProducts}`);
    console.log(`   🔄 Produtos com alterações: ${report.productsWithChanges} (${((report.productsWithChanges/report.totalProducts)*100).toFixed(1)}%)`);
    console.log(`   📊 Mudança média de preço: ${report.averagePriceChange.toFixed(2)}%`);
    console.log(`   🎯 Score de estabilidade: ${report.priceStabilityScore.toFixed(1)}%`);

    console.log('\n📈 MAIORES VARIAÇÕES:');
    if (report.biggestIncrease) {
      console.log(`   ⬆️ Maior aumento: ${report.biggestIncrease.productName}`);
      console.log(`      R$${report.biggestIncrease.oldPrice} → R$${report.biggestIncrease.newPrice} (+${report.biggestIncrease.changePercent.toFixed(2)}%)`);
      console.log(`      Motivo: ${report.biggestIncrease.reason}`);
    }

    if (report.biggestDecrease && report.biggestDecrease.changePercent < 0) {
      console.log(`   ⬇️ Maior redução: ${report.biggestDecrease.productName}`);
      console.log(`      R$${report.biggestDecrease.oldPrice} → R$${report.biggestDecrease.newPrice} (${report.biggestDecrease.changePercent.toFixed(2)}%)`);
      console.log(`      Motivo: ${report.biggestDecrease.reason}`);
    }

    console.log('\n💡 RECOMENDAÇÕES:');
    if (report.priceStabilityScore < 50) {
      console.log('   ⚠️ Alta volatilidade de preços detectada. Considere revisar configurações.');
    } else if (report.priceStabilityScore > 90) {
      console.log('   ✅ Preços estáveis. Sistema funcionando adequadamente.');
    } else {
      console.log('   📊 Volatilidade moderada. Monitoramento contínuo recomendado.');
    }

    if (Math.abs(report.averagePriceChange) > 20) {
      console.log('   ⚠️ Mudança média muito alta. Verifique parâmetros de ajuste.');
    }

    console.log('='.repeat(70));
  }

  async monitorPriceAlerts(): Promise<string[]> {
    console.log('🚨 Verificando alertas de preço...');

    const alerts: string[] = [];

    try {
      await connectDB();
      const products = await Product.find({});

      for (const product of products) {
        const changePercent = ((product.current_price - product.base_price) / product.base_price) * 100;

        // Alertas para mudanças muito altas
        if (changePercent > 50) {
          alerts.push(`🔴 ALERTA CRÍTICO: ${product.name} - Aumento de ${changePercent.toFixed(1)}%`);
        } else if (changePercent > 30) {
          alerts.push(`🟡 ALERTA: ${product.name} - Aumento de ${changePercent.toFixed(1)}%`);
        }

        // Alertas para reduções muito altas
        if (changePercent < -30) {
          alerts.push(`🔴 ALERTA CRÍTICO: ${product.name} - Redução de ${Math.abs(changePercent).toFixed(1)}%`);
        } else if (changePercent < -20) {
          alerts.push(`🟡 ALERTA: ${product.name} - Redução de ${Math.abs(changePercent).toFixed(1)}%`);
        }

        // Alerta para preços muito baixos ou altos
        if (product.current_price < 1) {
          alerts.push(`🔴 ALERTA: ${product.name} - Preço muito baixo: R$${product.current_price}`);
        }
        if (product.current_price > product.base_price * 3) {
          alerts.push(`🔴 ALERTA: ${product.name} - Preço 3x maior que base: R$${product.current_price}`);
        }
      }

      if (alerts.length > 0) {
        console.log('\n🚨 ALERTAS DETECTADOS:');
        alerts.forEach(alert => console.log(`   ${alert}`));
      } else {
        console.log('✅ Nenhum alerta detectado. Todos os preços estão dentro dos limites.');
      }

      return alerts;

    } catch (error) {
      console.error('❌ Erro ao verificar alertas:', error);
      throw error;
    } finally {
      await mongoose.connection.close();
    }
  }
}

// Funções exportadas
export async function generatePriceReport(): Promise<PriceMonitoringReport> {
  const monitor = new PriceMonitor();
  return await monitor.generateReport();
}

export async function checkPriceAlerts(): Promise<string[]> {
  const monitor = new PriceMonitor();
  return await monitor.monitorPriceAlerts();
}

// Execução direta se este arquivo for executado
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (process.argv[1] === __filename) {
  const command = process.argv[2];

  if (command === 'report') {
    generatePriceReport()
      .then(() => {
        console.log('✅ Relatório gerado com sucesso!');
        process.exit(0);
      })
      .catch((error) => {
        console.error('❌ Erro ao gerar relatório:', error);
        process.exit(1);
      });
  } else if (command === 'alerts') {
    checkPriceAlerts()
      .then((alerts) => {
        console.log(`✅ Verificação de alertas concluída! ${alerts.length} alertas encontrados.`);
        process.exit(0);
      })
      .catch((error) => {
        console.error('❌ Erro ao verificar alertas:', error);
        process.exit(1);
      });
  } else {
    console.log('📋 Uso:');
    console.log('  npm run ts-node src/scripts/pipelines/priceMonitor.ts report  - Gera relatório completo');
    console.log('  npm run ts-node src/scripts/pipelines/priceMonitor.ts alerts  - Verifica alertas');
    process.exit(0);
  }
}