/**
 * Calcula o preço ajustado baseado em eventos concorrentes próximos.
 * @param basePrice - Preço base do evento
 * @param competitorEvents - Lista de eventos concorrentes (mesma categoria, cidade e data)
 * @param config - Configuração de ajuste (IConfigOption)
 * @returns preço ajustado
 */
export function getCompetitorPrice(basePrice, competitorEvents, config) {
    // Filtra eventos com faixa de preço válida
    const validCompetitors = competitorEvents.filter(e => e.priceRange && typeof e.priceRange.min === 'number');
    if (validCompetitors.length === 0) {
        // Nenhum concorrente com preço, retorna base
        return basePrice;
    }
    // Calcula média dos preços mínimos dos concorrentes
    const avgMinPrice = validCompetitors.reduce((sum, e) => sum + (e.priceRange.min || 0), 0) / validCompetitors.length;
    let adjustedPrice = basePrice;
    // Se o preço base for maior que a média dos concorrentes, aplica ajuste
    if (basePrice > avgMinPrice) {
        if (config.type === 'decrease') {
            adjustedPrice = config.type_unit === '%'
                ? basePrice * (1 - config.value / 100)
                : Math.max(basePrice - config.value, 0);
        }
    }
    else if (basePrice < avgMinPrice) {
        if (config.type === 'increase') {
            adjustedPrice = config.type_unit === '%'
                ? basePrice * (1 + config.value / 100)
                : basePrice + config.value;
        }
    }
    return Math.max(adjustedPrice, 0);
}
//# sourceMappingURL=getCompetitorValue.js.map