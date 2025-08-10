/**
 * Determina a estação do ano baseada na data
 * @param date - Data para determinar a estação
 * @returns A estação correspondente à data
 */
export function getCurrentSeason(date = new Date()) {
    const month = date.getMonth() + 1; // getMonth() retorna 0-11, então somamos 1
    if (month >= 3 && month <= 5) {
        return 'spring'; // Março, Abril, Maio
    }
    else if (month >= 6 && month <= 8) {
        return 'summer'; // Junho, Julho, Agosto
    }
    else if (month >= 9 && month <= 11) {
        return 'autumn'; // Setembro, Outubro, Novembro
    }
    else {
        return 'winter'; // Dezembro, Janeiro, Fevereiro
    }
}
/**
 * Calcula o multiplicador de preço baseado na configuração sazonal
 * @param seasonConfig - Configuração sazonal do produto
 * @param currentDate - Data atual (opcional, usa data atual se não fornecida)
 * @returns Multiplicador de preço (1.0 = sem alteração)
 */
export function getSeasonMultiplicator(seasonConfig, currentDate = new Date()) {
    if (!seasonConfig || !seasonConfig.seasons || seasonConfig.seasons.length === 0) {
        return 1.0; // Sem configuração sazonal
    }
    const currentSeason = getCurrentSeason(currentDate);
    // Verifica se a estação atual está na lista de estações configuradas
    if (!seasonConfig.seasons.includes(currentSeason)) {
        return 1.0; // Estação atual não está configurada
    }
    // Calcula o multiplicador baseado no tipo e valor
    const percentage = seasonConfig.value / 100;
    if (seasonConfig.type === 'increase') {
        return 1 + percentage;
    }
    else {
        return 1 - percentage;
    }
}
/**
 * Função auxiliar para obter informações sobre quando a próxima mudança sazonal ocorrerá
 * @param currentDate - Data atual
 * @returns Informações sobre a próxima estação
 */
export function getNextSeasonInfo(currentDate = new Date()) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();
    let nextSeasonDate;
    let nextSeason;
    if (month < 3 || (month === 2 && day < 21)) {
        // Ainda no inverno, próxima é primavera
        nextSeasonDate = new Date(year, 2, 21); // 21 de março
        nextSeason = 'spring';
    }
    else if (month < 6 || (month === 5 && day < 21)) {
        // Primavera, próxima é verão
        nextSeasonDate = new Date(year, 5, 21); // 21 de junho
        nextSeason = 'summer';
    }
    else if (month < 9 || (month === 8 && day < 21)) {
        // Verão, próxima é outono
        nextSeasonDate = new Date(year, 8, 21); // 21 de setembro
        nextSeason = 'autumn';
    }
    else if (month < 12 || (month === 11 && day < 21)) {
        // Outono, próxima é inverno
        nextSeasonDate = new Date(year, 11, 21); // 21 de dezembro
        nextSeason = 'winter';
    }
    else {
        // Dezembro após dia 21, próxima é primavera do próximo ano
        nextSeasonDate = new Date(year + 1, 2, 21); // 21 de março do próximo ano
        nextSeason = 'spring';
    }
    // Se a data já passou este ano, vai para o próximo ano
    if (nextSeasonDate < currentDate) {
        if (nextSeason === 'spring') {
            nextSeasonDate = new Date(year + 1, 2, 21);
        }
        else if (nextSeason === 'summer') {
            nextSeasonDate = new Date(year + 1, 5, 21);
        }
        else if (nextSeason === 'autumn') {
            nextSeasonDate = new Date(year + 1, 8, 21);
        }
        else {
            nextSeasonDate = new Date(year + 1, 11, 21);
        }
    }
    const daysUntilChange = Math.ceil((nextSeasonDate.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24));
    return {
        nextSeason,
        daysUntilChange,
        changeDate: nextSeasonDate
    };
}
/**
 * Cria uma configuração sazonal de exemplo
 * @returns Configuração sazonal de exemplo
 */
export function createSampleSeasonConfig() {
    return {
        type: 'increase',
        value: 20,
        type_unit: '%',
        seasons: ['summer', 'winter']
    };
}
//# sourceMappingURL=getSeasonMultiplicator.js.map