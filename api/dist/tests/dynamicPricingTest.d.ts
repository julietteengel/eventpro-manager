/**
 * Teste da função calculateDynamicPrice usando produtos reais do banco de dados
 */
export declare function testDynamicPricingWithDatabase(): Promise<void>;
/**
 * Teste específico para um produto por nome
 */
export declare function testSpecificProduct(productName: string): Promise<void>;
/**
 * Teste de performance - calcular preços para muitos produtos
 */
export declare function performanceTest(): Promise<void>;
