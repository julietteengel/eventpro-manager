# Refatoração de Interfaces - Estrutura Organizada

## 📁 Nova Estrutura de Diretórios

```
src/
├── interfaces/
│   ├── index.ts              # Exporta todas as interfaces
│   ├── IUser.ts             # Interfaces do usuário
│   ├── IProduct.ts          # Interfaces do produto
│   └── IUserConfiguration.ts # Interfaces de configuração
├── models/
│   ├── User.ts              # Modelo do usuário (apenas schema)
│   ├── Product.ts           # Modelo do produto (apenas schema)
│   └── UserConfiguration.ts # Modelo de configuração (apenas schema)
├── resolvers/
├── schema/
├── scripts/
└── types/
```

## 🎯 Benefícios da Separação

### ✅ **Melhor Legibilidade**
- Interfaces organizadas em arquivos específicos
- Modelos focados apenas na lógica do banco de dados
- Separação clara entre tipos e implementação

### ✅ **Reutilização**
- Interfaces podem ser importadas em múltiplos lugares
- Evita duplicação de código
- Facilita manutenção

### ✅ **Organização**
- Estrutura mais limpa e escalável
- Fácil localização de tipos específicos
- Melhor experiência para desenvolvedores

## 📋 Interfaces Criadas

### 🔧 src/interfaces/IUser.ts
```typescript
import { Document } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  age: number;
}

export interface UserDocument extends IUser, Document {
  createdAt: Date;
  updatedAt: Date;
}
```

### 🏢 src/interfaces/IProduct.ts
```typescript
import { Document } from 'mongoose';

export interface IPriceOptions {
  increase_amount: number;
  increase_type: "%" | "UNIT";
}

export interface IConfigOption {
  type: "increase" | "decrease";
  value: number;
  type_unit: "%" | "unit";
}

export interface IPriceSetting {
  is_weather_enabled: IConfigOption;
  is_demand_enabled: IConfigOption;
  is_holidays_enabled: IConfigOption;
  is_gender_enabled: IConfigOption;
}

export interface IProduct {
  name: string;
  description: string;
  base_price: number;
  current_price: number;
  price_options: IPriceOptions;
  price_setting: IPriceSetting;
}

export interface ProductDocument extends IProduct, Document {
  createdAt: Date;
  updatedAt: Date;
}
```

### ⚙️ src/interfaces/IUserConfiguration.ts
```typescript
import { Document } from 'mongoose';
import { IConfigOption } from './IProduct.js';

export interface IUserConfiguration {
  user_id: string;
  product_id: string;
  is_weather_enabled: IConfigOption;
  is_demand_enabled: IConfigOption;
  is_holidays_enabled: IConfigOption;
  is_gender_enabled: IConfigOption;
}

export interface UserConfigurationDocument extends IUserConfiguration, Document {
  createdAt: Date;
  updatedAt: Date;
}
```

### 📦 src/interfaces/index.ts
```typescript
// User interfaces
export * from './IUser.js';

// Product interfaces
export * from './IProduct.js';

// UserConfiguration interfaces
export * from './IUserConfiguration.js';
```

## 🔄 Modelos Atualizados

### 👤 User.ts (Simplificado)
```typescript
import mongoose, { Schema } from 'mongoose';
import { IUser, UserDocument } from '../interfaces/IUser.js';

const userSchema = new Schema<UserDocument>({
  // ... schema definition
});

export const User = mongoose.model<UserDocument>('User', userSchema);
```

### 📦 Product.ts (Simplificado)
```typescript
import mongoose, { Schema } from 'mongoose';
import {
  IPriceOptions,
  IConfigOption,
  IPriceSetting,
  IProduct,
  ProductDocument
} from '../interfaces/IProduct.js';

const productSchema = new Schema<ProductDocument>({
  // ... schema definition
});

export const Product = mongoose.model<ProductDocument>('Product', productSchema);
```

## 📝 Como Usar

### 💡 Importando Interfaces
```typescript
// Importar uma interface específica
import { IUser } from '../interfaces/IUser.js';

// Importar múltiplas interfaces
import { IProduct, ProductDocument } from '../interfaces/IProduct.js';

// Importar todas as interfaces
import * from '../interfaces/index.js';
```

### 🔧 Criando Novos Modelos
```typescript
// 1. Criar interface em src/interfaces/INewModel.ts
export interface INewModel {
  field1: string;
  field2: number;
}

export interface NewModelDocument extends INewModel, Document {
  createdAt: Date;
  updatedAt: Date;
}

// 2. Criar modelo em src/models/NewModel.ts
import { INewModel, NewModelDocument } from '../interfaces/INewModel.js';

const newModelSchema = new Schema<NewModelDocument>({
  // schema definition
});

export const NewModel = mongoose.model<NewModelDocument>('NewModel', newModelSchema);

// 3. Exportar no index
export * from './INewModel.js';
```

## ✅ Verificação da Refatoração

### 🧪 Testes Realizados
- ✅ **Compilação TypeScript**: Sem erros
- ✅ **Seed de dados**: Funcionando perfeitamente
- ✅ **Modelos**: Usando interfaces corretamente
- ✅ **Resolvers**: Importando tipos corretamente

### 📊 Estrutura Final
```
interfaces/
├── index.ts (4 exports)
├── IUser.ts (2 interfaces)
├── IProduct.ts (5 interfaces)
└── IUserConfiguration.ts (2 interfaces)

models/
├── User.ts (apenas mongoose schema)
├── Product.ts (apenas mongoose schema)
└── UserConfiguration.ts (apenas mongoose schema)
```

## 🎉 Resultado

A refatoração foi concluída com sucesso! Agora temos:

- **Melhor organização** de código
- **Interfaces separadas** dos modelos
- **Reutilização** facilitada
- **Manutenção** mais simples
- **Legibilidade** aprimorada

Todos os testes passaram e o projeto mantém a mesma funcionalidade com uma estrutura muito mais limpa e profissional! 🚀
