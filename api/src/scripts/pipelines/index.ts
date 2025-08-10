#!/usr/bin/env node

import { runPriceUpdatePipeline, schedulePriceUpdates } from './priceUpdatePipeline.js';
import { generatePriceReport, checkPriceAlerts } from './priceMonitor.js';

interface PipelineOptions {
  updatePrices?: boolean;
  generateReport?: boolean;
  checkAlerts?: boolean;
  schedule?: boolean;
  intervalMinutes?: number;
}

class PipelineOrchestrator {
  async runFullPipeline(options: PipelineOptions = {}): Promise<void> {
    const {
      updatePrices = true,
      generateReport = true,
      checkAlerts = true,
      schedule = false,
      intervalMinutes = 30
    } = options;

    console.log('🚀 Iniciando Orquestrador de Pipelines de Preços');
    console.log('='.repeat(60));
    console.log(`📅 Execução iniciada em: ${new Date().toLocaleString('pt-BR')}`);
    console.log('─'.repeat(60));

    try {
      // 1. Atualizar preços se solicitado
      if (updatePrices) {
        console.log('\n📊 ETAPA 1: Atualizando preços dos produtos...');
        const updateResults = await runPriceUpdatePipeline();
        console.log(`✅ Atualização concluída: ${updateResults.length} produtos processados`);
      }

      // 2. Gerar relatório se solicitado
      if (generateReport) {
        console.log('\n📈 ETAPA 2: Gerando relatório de monitoramento...');
        const report = await generatePriceReport();
        console.log(`✅ Relatório gerado com ${report.totalProducts} produtos analisados`);
      }

      // 3. Verificar alertas se solicitado
      if (checkAlerts) {
        console.log('\n🚨 ETAPA 3: Verificando alertas de preço...');
        const alerts = await checkPriceAlerts();
        if (alerts.length > 0) {
          console.log(`⚠️ ${alerts.length} alertas detectados!`);
        } else {
          console.log('✅ Nenhum alerta detectado');
        }
      }

      // 4. Agendar execuções automáticas se solicitado
      if (schedule) {
        console.log(`\n⏰ ETAPA 4: Agendando execuções automáticas a cada ${intervalMinutes} minutos...`);
        await schedulePriceUpdates(intervalMinutes);
        console.log('✅ Agendamento configurado com sucesso');

        // Manter o processo rodando para execuções agendadas
        console.log('🔄 Processo em execução contínua. Use Ctrl+C para parar.');
        process.on('SIGINT', () => {
          console.log('\n👋 Encerrando orquestrador de pipelines...');
          process.exit(0);
        });

        // Manter processo vivo
        setInterval(() => {
          console.log(`💓 Pipeline ativo - ${new Date().toLocaleString('pt-BR')}`);
        }, 5 * 60 * 1000); // Log a cada 5 minutos
      }

      console.log('\n' + '='.repeat(60));
      console.log('🎉 Orquestrador de Pipelines executado com sucesso!');
      console.log(`⏰ Finalizado em: ${new Date().toLocaleString('pt-BR')}`);
      console.log('='.repeat(60));

    } catch (error) {
      console.error('\n❌ Erro na execução do orquestrador:', error);
      throw error;
    }
  }

  async runQuickCheck(): Promise<void> {
    console.log('⚡ Execução rápida: Verificação de alertas apenas');

    try {
      const alerts = await checkPriceAlerts();

      if (alerts.length > 0) {
        console.log(`\n🚨 ${alerts.length} alertas detectados:`);
        alerts.forEach(alert => console.log(`   ${alert}`));
      } else {
        console.log('\n✅ Sistema funcionando normalmente. Nenhum alerta detectado.');
      }

    } catch (error) {
      console.error('❌ Erro na verificação rápida:', error);
      throw error;
    }
  }

  async runPriceUpdateOnly(): Promise<void> {
    console.log('🔄 Execução: Atualização de preços apenas');

    try {
      const results = await runPriceUpdatePipeline();
      console.log(`✅ ${results.length} produtos processados`);

      const updated = results.filter(r => r.priceChanged).length;
      const maintained = results.filter(r => !r.priceChanged).length;

      console.log(`📊 Resumo: ${updated} atualizados, ${maintained} mantidos`);

    } catch (error) {
      console.error('❌ Erro na atualização de preços:', error);
      throw error;
    }
  }
}

// Função para processar argumentos da linha de comando
function parseArguments(): PipelineOptions & { mode?: string } {
  const args = process.argv.slice(2);
  const options: PipelineOptions & { mode?: string } = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    switch (arg) {
      case '--mode':
        options.mode = args[++i];
        break;
      case '--no-update':
        options.updatePrices = false;
        break;
      case '--no-report':
        options.generateReport = false;
        break;
      case '--no-alerts':
        options.checkAlerts = false;
        break;
      case '--schedule':
        options.schedule = true;
        break;
      case '--interval':
        options.intervalMinutes = parseInt(args[++i]) || 30;
        break;
      case '--help':
        printHelp();
        process.exit(0);
      default:
        if (arg.startsWith('--')) {
          console.log(`❌ Opção desconhecida: ${arg}`);
          printHelp();
          process.exit(1);
        }
    }
  }

  return options;
}

function printHelp(): void {
  console.log('📋 USO DO ORQUESTRADOR DE PIPELINES');
  console.log('='.repeat(50));
  console.log('node pipelines/index.js [opções]');
  console.log('');
  console.log('MODOS DE EXECUÇÃO:');
  console.log('  --mode full      Execução completa (padrão)');
  console.log('  --mode quick     Verificação rápida de alertas');
  console.log('  --mode update    Apenas atualização de preços');
  console.log('');
  console.log('OPÇÕES:');
  console.log('  --no-update      Pular atualização de preços');
  console.log('  --no-report      Pular geração de relatório');
  console.log('  --no-alerts      Pular verificação de alertas');
  console.log('  --schedule       Agendar execuções automáticas');
  console.log('  --interval N     Intervalo em minutos (padrão: 30)');
  console.log('  --help           Mostrar esta ajuda');
  console.log('');
  console.log('EXEMPLOS:');
  console.log('  node pipelines/index.js                    # Execução completa');
  console.log('  node pipelines/index.js --mode quick       # Só verificar alertas');
  console.log('  node pipelines/index.js --schedule --interval 60  # Agendar a cada hora');
  console.log('  node pipelines/index.js --no-report        # Sem relatório');
}

// Execução principal
async function main(): Promise<void> {
  const options = parseArguments();
  const orchestrator = new PipelineOrchestrator();

  try {
    switch (options.mode) {
      case 'quick':
        await orchestrator.runQuickCheck();
        break;
      case 'update':
        await orchestrator.runPriceUpdateOnly();
        break;
      case 'full':
      default:
        await orchestrator.runFullPipeline(options);
        break;
    }

    if (!options.schedule) {
      process.exit(0);
    }

  } catch (error) {
    console.error('❌ Erro fatal:', error);
    process.exit(1);
  }
}

// Executar apenas se este arquivo for o principal
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (process.argv[1] === __filename) {
  main();
}

export { PipelineOrchestrator };
export default main;
