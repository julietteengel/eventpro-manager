# 🔄 Sistema de Pipelines de Preços

Este sistema automatiza a verificação e atualização de preços dos produtos baseado nas configurações de pricing dinâmico.

## 📁 Estrutura

```
src/scripts/pipelines/
├── index.ts                 # Orquestrador principal
├── priceUpdatePipeline.ts   # Pipeline de atualização de preços
├── priceMonitor.ts          # Monitoramento e relatórios
└── README.md               # Este arquivo
```

## 🚀 Como Usar

### 1. Execução Manual Completa

```bash
# Execução completa: atualiza preços + relatório + alertas
node --loader ts-node/esm src/scripts/pipelines/index.ts

# ou usando npx
npx ts-node src/scripts/pipelines/index.ts
```

### 2. Modos de Execução

```bash
# Verificação rápida (apenas alertas)
npx ts-node src/scripts/pipelines/index.ts --mode quick

# Apenas atualização de preços
npx ts-node src/scripts/pipelines/index.ts --mode update

# Execução completa (padrão)
npx ts-node src/scripts/pipelines/index.ts --mode full
```

### 3. Execução Agendada

```bash
# Agendar execução a cada 30 minutos (padrão)
npx ts-node src/scripts/pipelines/index.ts --schedule

# Agendar execução a cada 60 minutos
npx ts-node src/scripts/pipelines/index.ts --schedule --interval 60

# Agendar apenas atualizações (sem relatórios)
npx ts-node src/scripts/pipelines/index.ts --schedule --no-report --no-alerts
```

### 4. Execução de Componentes Individuais

```bash
# Apenas atualizar preços
npx ts-node src/scripts/pipelines/priceUpdatePipeline.ts

# Apenas gerar relatório
npx ts-node src/scripts/pipelines/priceMonitor.ts report

# Apenas verificar alertas
npx ts-node src/scripts/pipelines/priceMonitor.ts alerts
```

## ⚙️ Configurações

### Parâmetros do Pipeline de Preços

O pipeline considera os seguintes fatores:

- **🌤️ Clima**: Dados meteorológicos de São Paulo
- **📈 Demanda**: Baseada no estoque disponível
- **🎉 Feriados**: Lista de feriados brasileiros
- **⏰ Horários**: Horários de pico configurados
- **🗓️ Sazonalidade**: Estações do ano
- **👤 Gênero**: Configurações por gênero (padrão: masculino)

### Thresholds de Alertas

- **🔴 Crítico**: Mudanças > 50% ou < -30%
- **🟡 Atenção**: Mudanças > 30% ou < -20%
- **💰 Preços Baixos**: < R$ 1,00
- **💸 Preços Altos**: > 3x preço base

## 📊 Relatórios

O sistema gera relatórios com:

- Total de produtos analisados
- Produtos com alterações de preço
- Mudança média de preços
- Maiores aumentos e reduções
- Score de estabilidade de preços
- Recomendações automáticas

## 🚨 Sistema de Alertas

### Tipos de Alertas

1. **Mudanças Extremas**: Produtos com variações muito altas
2. **Preços Anômalos**: Valores muito baixos ou altos
3. **Instabilidade**: Muitas mudanças em pouco tempo

### Notificações

Os alertas são exibidos no console e podem ser integrados com:
- Slack/Discord (futuro)
- Email (futuro)
- SMS (futuro)

## 🔧 Configuração Avançada

### Variáveis de Ambiente

```bash
# Configurações do banco de dados
MONGODB_URI=mongodb://localhost:27017/seu_banco

# Configurações de API (se aplicável)
WEATHER_API_KEY=sua_chave_da_api_clima
```

### Personalização

Para personalizar o comportamento:

1. **Cidade padrão**: Edite `priceUpdatePipeline.ts` linha ~65
2. **Intervalos de execução**: Ajuste via `--interval`
3. **Thresholds de alerta**: Edite `priceMonitor.ts` linha ~140-160
4. **Feriados**: Adicione em `priceUpdatePipeline.ts` método `isHoliday()`

## 📈 Monitoramento em Produção

### Execução Contínua

Para produção, recomenda-se usar um process manager:

```bash
# PM2
pm2 start src/scripts/pipelines/index.ts --name "price-pipeline" -- --schedule --interval 30

# Forever
forever start src/scripts/pipelines/index.ts --schedule --interval 30

# Systemd (Linux)
# Criar arquivo de serviço em /etc/systemd/system/
```

### Logs

Os pipelines geram logs detalhados:

```bash
# Redirecionar logs para arquivo
npx ts-node src/scripts/pipelines/index.ts > logs/pipeline.log 2>&1

# Acompanhar logs em tempo real
tail -f logs/pipeline.log
```

## 🔍 Debugging

### Logs Detalhados

O sistema já inclui logs detalhados para cada etapa:

- 🔧 Configurações do produto
- 💰 Cálculos de preço
- 📊 Aplicação de multiplicadores
- ✅ Resultados das atualizações

### Modo de Desenvolvimento

Para desenvolvimento, use:

```bash
# Executar com logs extra detalhados
DEBUG=* npx ts-node src/scripts/pipelines/index.ts

# Executar apenas um produto específico (modificar código)
# Adicionar filtro em priceUpdatePipeline.ts linha ~45
```

## 🤝 Integração com API

O sistema pode ser integrado com a API GraphQL:

```graphql
# Exemplo de mutation para execução manual
mutation TriggerPriceUpdate {
  triggerPriceUpdate {
    success
    updatedProducts
    message
  }
}
```

## 📝 Exemplos de Uso

### 1. Monitoramento de E-commerce

```bash
# Execução a cada 15 minutos durante horário comercial
npx ts-node src/scripts/pipelines/index.ts --schedule --interval 15
```

### 2. Verificação Pós-Deploy

```bash
# Verificar se deploy não afetou os preços
npx ts-node src/scripts/pipelines/index.ts --mode quick
```

### 3. Relatório Semanal

```bash
# Gerar apenas relatório (sem atualizar preços)
npx ts-node src/scripts/pipelines/index.ts --no-update --no-alerts
```

## 🆘 Solução de Problemas

### Erro de Conexão com Banco

```bash
# Verificar se MongoDB está rodando
sudo systemctl status mongod

# Testar conexão
mongo mongodb://localhost:27017/seu_banco
```

### Erro de API de Clima

- Verificar chave da API
- Verificar limites de requests
- Usar fallback para dados mockados

### Performance

- Para muitos produtos (>1000), considere processamento em lotes
- Ajuste timeouts de conexão
- Use índices no MongoDB para queries

---

## 📞 Suporte

Para dúvidas ou problemas:

1. Verificar logs detalhados
2. Consultar esta documentação
3. Revisar configurações do produto
4. Testar com modo `--mode quick` primeiro
