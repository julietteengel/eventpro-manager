import axios from 'axios';
import * as cheerio from 'cheerio';
import { ocrService } from './ocrService.js';
export class PriceScraper {
    constructor() {
        this.userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
    }
    /**
     * Scrape price from Ticketmaster event page using both text and OCR
     */
    async scrapeTicketmasterPrice(url) {
        try {
            console.log(`🔍 Scraping price from: ${url}`);
            // Always try both methods and combine results
            const allPrices = [];
            let scrapingMethods = [];
            const response = await axios.get(url, {
                headers: {
                    'User-Agent': this.userAgent,
                    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                    'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'DNT': '1',
                    'Connection': 'keep-alive',
                    'Upgrade-Insecure-Requests': '1'
                },
                timeout: 10000
            });
            const $ = cheerio.load(response.data);
            // STEP 1: Text scraping for VIP packages and visible text prices
            console.log('📝 Step 1: Text scraping...');
            const textPrices = this.extractTextPrices($, url);
            if (textPrices.length > 0) {
                allPrices.push(...textPrices);
                scrapingMethods.push('text');
                console.log(`✅ Text scraping found: ${textPrices.length} prices`);
            }
            // STEP 2: OCR for prices in images
            console.log('🖼️ Step 2: OCR scraping...');
            try {
                const ocrResult = await ocrService.extractPricesFromPage(url);
                if (ocrResult.prices.length > 0 && ocrResult.confidence > 30) {
                    allPrices.push(...ocrResult.prices);
                    scrapingMethods.push('ocr');
                    console.log(`✅ OCR scraping found: ${ocrResult.prices.length} prices`);
                }
                else {
                    console.log(`⚠️ OCR failed: ${ocrResult.error || 'Low confidence'}`);
                }
            }
            catch (ocrError) {
                console.log(`⚠️ OCR error: ${ocrError.message}`);
            }
            // STEP 3: Combine and analyze all prices
            const uniquePrices = [...new Set(allPrices)]
                .filter(price => price > 10 && price < 100000) // Remove invalid prices
                .sort((a, b) => a - b);
            console.log(`📊 Combined results: ${uniquePrices.length} unique prices from [${scrapingMethods.join(', ')}]`);
            if (uniquePrices.length > 0) {
                const minPrice = Math.min(...uniquePrices);
                const maxPrice = Math.max(...uniquePrices);
                console.log(`💰 Final price range: R$ ${minPrice} - R$ ${maxPrice}`);
                return {
                    price: minPrice, // Cheapest price as main price
                    currency: 'BRL',
                    type: uniquePrices.length > 1 ? 'range_available' : 'single_price',
                    availability: 'available',
                    priceRange: {
                        min: minPrice,
                        max: maxPrice,
                        allPrices: uniquePrices.slice(0, 10) // Store up to 10 prices
                    },
                    scrapingMethods: scrapingMethods.join('+')
                };
            }
            return { error: 'No prices found with both text and OCR methods' };
        }
        catch (error) {
            console.error(`❌ Error scraping price from ${url}:`, error.message);
            return { error: `Failed to scrape price: ${error.message}` };
        }
    }
    /**
     * Extract prices from text content (VIP packages, visible prices)
     */
    extractTextPrices($, url) {
        const foundPrices = [];
        // Method 1: Look for Ticketmaster Brazil specific price structures
        console.log('🎯 Method 1: Looking for price table and VIP sections...');
        // Look for price table (SETORES E PREÇOS)
        const priceTableRows = $('table tr, .price-table tr, [class*="setor"], [class*="price"]').length;
        console.log(`📊 Found ${priceTableRows} potential price table elements`);
        // Look for VIP sections (PACOTES VIP)
        const vipSections = $('*:contains("VIP"), *:contains("Pacote"), *:contains("PACOTE")').length;
        console.log(`👑 Found ${vipSections} potential VIP elements`);
        const priceSelectors = [
            // Price table selectors
            'table td:contains("R$")',
            'tr td:contains("R$")',
            '[class*="price"] *:contains("R$")',
            '[class*="setor"] *:contains("R$")',
            // VIP package selectors
            '*:contains("VIP") ~ *:contains("R$")',
            '*:contains("Pacote") ~ *:contains("R$")',
            '*:contains("PACOTE") + *:contains("R$")',
            // General Ticketmaster selectors
            '.price-display .price',
            '.ticket-price',
            '[data-testid="price"]',
            '.pricing-info .price'
        ];
        for (const selector of priceSelectors) {
            $(selector).each((index, element) => {
                const priceText = $(element).text().trim();
                if (priceText.includes('R$') && priceText.length < 500) { // Avoid huge text blocks
                    console.log(`💰 Selector "${selector}" found: "${priceText.substring(0, 100)}"`);
                    const extractedPrices = this.extractPricesFromText(priceText);
                    if (extractedPrices.length > 0) {
                        foundPrices.push(...extractedPrices);
                    }
                }
            });
        }
        // Method 2: Look for elements containing "R$" 
        $('*:contains("R$")').each((index, element) => {
            const priceText = $(element).text().trim();
            // Skip if too long (likely entire page content)
            if (priceText.length > 1000)
                return;
            // Skip if it's a parent element of other price elements
            if ($(element).find('*:contains("R$")').length > 0)
                return;
            const extractedPrices = this.extractPricesFromText(priceText);
            if (extractedPrices.length > 0) {
                console.log(`💰 Found price text: "${priceText.substring(0, 200)}"`);
                foundPrices.push(...extractedPrices);
            }
        });
        // Method 3: Specific search for Kylie Minogue price patterns
        console.log('🔍 Method 3: Looking for specific price patterns...');
        // Look for all Brazilian price patterns including "a partir de" format
        const specificPatterns = [
            /a partir de R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi, // "a partir de R$ 180" format
            /partir de R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi, // "partir de R$ 180" format  
            /ingressos.*?R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi, // "Ingressos: R$ 180" format
            /R\$\s*(\d{2,3},\d{2})/g, // R$50,00 or R$320,50 format
            /R\$\s*(\d{3},00)/g, // R$395,00 format
            /R\$\s*(\d{1}\.\d{3},\d{2})/g, // R$1.200,00 format  
            /R\$\s*(\d{1}\.\d{3})/g, // R$1.200 format (without cents)
            /R\$\s*(\d{1,4})/g, // R$50 or R$1200 (simple format)
            /(\d{1}\.\d{3},\d{2})\s*reais/gi, // 1.200,00 reais format
            /camarote.*?R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi, // camarote R$ pattern
            /vip.*?R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi // VIP R$ pattern
        ];
        const bodyText = $('body').text();
        for (const pattern of specificPatterns) {
            let match;
            while ((match = pattern.exec(bodyText)) !== null) {
                const priceStr = match[1];
                const cleanPrice = priceStr.replace(/\./g, '').replace(',', '.');
                const price = parseFloat(cleanPrice);
                if (!isNaN(price) && price > 20 && price < 15000) { // Expanded range for VIP/Camarote
                    foundPrices.push(price);
                    console.log(`✅ Pattern match: R$${priceStr} -> ${price} (${match[0]})`);
                }
                else {
                    console.log(`❌ Pattern rejected: ${priceStr} -> ${price} (out of range 20-15000)`);
                }
            }
        }
        // Method 4: Specific camarote/VIP search
        console.log('👑 Method 4: Specific camarote/VIP search...');
        const camaroteText = bodyText.toLowerCase();
        // Look for camarote mentions with prices nearby
        const camaroteIndex = camaroteText.indexOf('camarote');
        if (camaroteIndex !== -1) {
            // Extract 200 characters around "camarote"
            const start = Math.max(0, camaroteIndex - 100);
            const end = Math.min(bodyText.length, camaroteIndex + 100);
            const camaroteSection = bodyText.substring(start, end);
            console.log(`🎪 Found camarote section: "${camaroteSection}"`);
            // Extract prices from camarote section
            const camarotePrices = this.extractPricesFromText(camaroteSection);
            if (camarotePrices.length > 0) {
                foundPrices.push(...camarotePrices);
                console.log(`👑 Camarote prices found: ${camarotePrices}`);
            }
        }
        // Method 4: Full body text search as final fallback
        if (foundPrices.length === 0) {
            const bodyPrices = this.extractPricesFromText(bodyText);
            foundPrices.push(...bodyPrices);
            if (bodyPrices.length > 0) {
                console.log(`💡 Found ${bodyPrices.length} prices in body text`);
            }
        }
        // Remove duplicates and return
        const uniquePrices = [...new Set(foundPrices)].sort((a, b) => a - b);
        console.log(`📝 Text extraction found ${uniquePrices.length} unique prices:`, uniquePrices.slice(0, 10));
        return uniquePrices;
    }
    /**
     * Extract all prices from a text string
     */
    extractPricesFromText(text) {
        const prices = [];
        // More comprehensive Brazilian price patterns
        const pricePatterns = [
            // Standard format: R$ 180, R$ 1.200,00
            /R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/g,
            // "A partir de" format: a partir de R$ 180
            /a partir de R\$\s*(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)/gi,
            // Numbers followed by reais: 180 reais
            /(\d{1,4}(?:\.\d{3})*(?:,\d{2})?)\s+reais/gi
        ];
        for (const regex of pricePatterns) {
            let match;
            while ((match = regex.exec(text)) !== null) {
                const cleanPrice = match[1].replace(/\./g, '').replace(',', '.');
                const price = parseFloat(cleanPrice);
                if (!isNaN(price) && price > 10 && price < 100000) {
                    prices.push(price);
                    console.log(`💰 Extracted price: R$ ${price} from "${match[0]}"`);
                }
            }
        }
        return [...new Set(prices)]; // Remove duplicates
    }
    /**
     * Scrape prices from multiple URLs in parallel
     */
    async scrapePrices(urls) {
        const promises = urls.map(url => this.scrapeTicketmasterPrice(url));
        return Promise.all(promises);
    }
    /**
     * Add delay between requests to be respectful
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    /**
     * Scrape prices with delays between requests
     */
    async scrapePricesWithDelay(urls, delayMs = 1000) {
        const results = [];
        for (const url of urls) {
            const result = await this.scrapeTicketmasterPrice(url);
            results.push(result);
            // Add delay between requests
            if (urls.indexOf(url) < urls.length - 1) {
                await this.delay(delayMs);
            }
        }
        return results;
    }
}
// Export singleton instance
export const priceScraper = new PriceScraper();
//# sourceMappingURL=priceScraper.js.map