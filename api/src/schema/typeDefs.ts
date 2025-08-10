import { mergeTypeDefs } from '@graphql-tools/merge';
import { allTypeDefs } from './types/index.js';

export const typeDefs = mergeTypeDefs(allTypeDefs);
