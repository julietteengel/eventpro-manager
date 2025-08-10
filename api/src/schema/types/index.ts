import { baseTypeDefs } from './baseTypes.js';
import { userTypeDefs } from './userTypes.js';
import { productTypeDefs } from './productTypes.js';
import { userConfigurationTypeDefs } from './userConfigurationTypes.js';
import { weatherTypeDefs } from './weatherTypes.js';
import { aiTypeDefs } from './aiTypes.js';
import { eventsTypeDefs } from './eventsTypes.js';
import { dynamicPriceTypeDefs } from './dynamicPriceTypes.js';

export {
  baseTypeDefs,
  userTypeDefs,
  productTypeDefs,
  userConfigurationTypeDefs,
  weatherTypeDefs,
  aiTypeDefs,
  eventsTypeDefs,
  dynamicPriceTypeDefs
};

export const allTypeDefs = [
  baseTypeDefs,
  userTypeDefs,
  productTypeDefs,
  userConfigurationTypeDefs,
  weatherTypeDefs,
  aiTypeDefs,
  eventsTypeDefs,
  dynamicPriceTypeDefs
];
