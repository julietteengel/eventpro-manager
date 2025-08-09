# Product Price Settings - New Architecture

## 🔄 Mudança Arquitetural

**ANTES:** Configurações globais por usuário (UserConfiguration)
**AGORA:** Configurações específicas por produto (PriceSetting)

## ✅ Nova Estrutura

### 📦 Product Schema Atualizado
```typescript
{
  id: ID!
  name: String!
  description: String!
  base_price: Float!
  current_price: Float!
  price_options: {
    increase_amount: Float!
    increase_type: "%" | "UNIT"
  }
  price_setting: {
    is_weather_enabled: {
      type: "increase" | "decrease"
      value: Float!
      type_unit: "%" | "unit"
    }
    is_demand_enabled: {
      type: "increase" | "decrease"
      value: Float!
      type_unit: "%" | "unit"
    }
    is_holidays_enabled: {
      type: "increase" | "decrease"
      value: Float!
      type_unit: "%" | "unit"
    }
    is_gender_enabled: {
      type: "increase" | "decrease"
      value: Float!
      type_unit: "%" | "unit"
    }
  }
  createdAt: String!
  updatedAt: String!
}
```

## 🎯 Benefícios da Nova Abordagem

1. **Configuração por Produto**: Cada produto tem suas próprias regras de precificação
2. **Maior Flexibilidade**: Diferentes produtos podem reagir de forma diferente aos mesmos fatores
3. **Lógica de Negócio**: Mais realista - ex: quadra de futebol pode ter desconto com chuva, mas espaço de eventos aumenta preço em feriados

## 🚀 Queries GraphQL Atualizadas

### 📋 Buscar produtos com configurações
```graphql
query {
  products {
    id
    name
    description
    base_price
    current_price
    price_options {
      increase_amount
      increase_type
    }
    price_setting {
      is_weather_enabled {
        type
        value
        type_unit
      }
      is_demand_enabled {
        type
        value
        type_unit
      }
      is_holidays_enabled {
        type
        value
        type_unit
      }
      is_gender_enabled {
        type
        value
        type_unit
      }
    }
    createdAt
    updatedAt
  }
}
```

### ➕ Criar produto com configurações específicas
```graphql
mutation {
  createProduct(input: {
    name: "Tennis Court Premium"
    description: "Indoor tennis court with air conditioning"
    base_price: 60.0
    current_price: 60.0
    price_options: {
      increase_amount: 15
      increase_type: "%"
    }
    price_setting: {
      is_weather_enabled: {
        type: "increase"
        value: 30
        type_unit: "%"
      }
      is_demand_enabled: {
        type: "increase"
        value: 25
        type_unit: "%"
      }
      is_holidays_enabled: {
        type: "increase"
        value: 50
        type_unit: "%"
      }
      is_gender_enabled: {
        type: "decrease"
        value: 10
        type_unit: "%"
      }
    }
  }) {
    id
    name
    price_setting {
      is_weather_enabled {
        type
        value
        type_unit
      }
    }
  }
}
```

### ✏️ Atualizar apenas as configurações de preço
```graphql
mutation {
  updateProduct(id: "PRODUCT_ID", input: {
    price_setting: {
      is_weather_enabled: {
        type: "decrease"
        value: 20
        type_unit: "%"
      }
      is_demand_enabled: {
        type: "increase"
        value: 40
        type_unit: "%"
      }
    }
  }) {
    id
    name
    price_setting {
      is_weather_enabled {
        type
        value
        type_unit
      }
      is_demand_enabled {
        type
        value
        type_unit
      }
    }
  }
}
```

## 📊 Exemplos de Produtos com Configurações Realistas

### 🏀 Trampoline Session
```json
{
  "price_setting": {
    "is_weather_enabled": { "type": "increase", "value": 20, "type_unit": "%" },
    "is_demand_enabled": { "type": "increase", "value": 15, "type_unit": "%" },
    "is_holidays_enabled": { "type": "increase", "value": 30, "type_unit": "%" },
    "is_gender_enabled": { "type": "decrease", "value": 5, "type_unit": "%" }
  }
}
```
*Lógica: Atividade indoor aumenta preço com mau tempo, alta demanda em feriados*

### ⚽ Football Field
```json
{
  "price_setting": {
    "is_weather_enabled": { "type": "decrease", "value": 20, "type_unit": "%" },
    "is_demand_enabled": { "type": "increase", "value": 30, "type_unit": "%" },
    "is_holidays_enabled": { "type": "increase", "value": 25, "type_unit": "%" },
    "is_gender_enabled": { "type": "increase", "value": 5, "type_unit": "%" }
  }
}
```
*Lógica: Campo ao ar livre com desconto em mau tempo, alta demanda weekend/feriados*

### 🎪 Rooftop Event Space
```json
{
  "price_setting": {
    "is_weather_enabled": { "type": "decrease", "value": 30, "type_unit": "%" },
    "is_demand_enabled": { "type": "increase", "value": 50, "type_unit": "%" },
    "is_holidays_enabled": { "type": "increase", "value": 75, "type_unit": "%" },
    "is_gender_enabled": { "type": "increase", "value": 0, "type_unit": "%" }
  }
}
```
*Lógica: Espaço de eventos premium com grandes variações sazonais*

## 🔧 Como Usar

1. **Popular banco de dados:**
   ```bash
   npm run seed
   ```

2. **Iniciar servidor:**
   ```bash
   npm run dev
   ```

3. **Acessar GraphQL Playground:**
   ```
   http://localhost:4001/graphql
   ```

## 💡 Casos de Uso

### 1. Sistema de Preços Dinâmicos
Cada produto pode reagir diferentemente aos mesmos fatores externos:
- **Clima**: Esportes indoor vs outdoor
- **Demanda**: Horários de pico personalizados
- **Feriados**: Eventos vs esportes regulares
- **Gênero**: Promoções específicas

### 2. Configuração Flexível por Admin
Administradores podem ajustar as configurações de cada produto independentemente.

### 3. Algoritmos de Precificação
Base para implementar algoritmos de machine learning que ajustem preços automaticamente.

## ✅ Status da Implementação

- ✅ **PriceSetting integrado ao Product**
- ✅ **Schema GraphQL atualizado**
- ✅ **Resolvers funcionando**
- ✅ **Seed com dados realistas**
- ✅ **Tipagem TypeScript completa**
- ⚠️ **UserConfiguration mantido** (para compatibilidade, mas deprecated)

🎉 **Sistema de preços por produto implementado com sucesso!**
