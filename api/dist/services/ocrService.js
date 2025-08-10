import puppeteer from 'puppeteer';
import { createWorker } from 'tesseract.js';
export class OCRService {
    constructor() {
        this.browser = null;
    }
    /**
     * Initialize Puppeteer browser
     */
    async getBrowser() {
        if (!this.browser) {
            console.log('🚀 Launching Puppeteer browser...');
            this.browser = await puppeteer.launch({
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-accelerated-2d-canvas',
                    '--disable-gpu',
                    '--window-size=1920x1080'
                ]
            });
        }
        return this.browser;
    }
    /**
     * Take screenshot of specific areas that might contain prices
     */
    async screenshotPriceAreas(url) {
        const browser = await this.getBrowser();
        const page = await browser.newPage();
        try {
            console.log(`📸 Taking screenshot of: ${url}`);
            // Set viewport and user agent
            await page.setViewport({ width: 1920, height: 1080 });
            await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
            // Navigate to page
            await page.goto(url, {
                waitUntil: 'networkidle2',
                timeout: 30000
            });
            // Wait a bit for dynamic content to load
            await new Promise(resolve => setTimeout(resolve, 3000));
            const screenshots = [];
            // Common selectors where prices might be in images
            const priceAreaSelectors = [
                '.price-section',
                '.pricing-info',
                '.ticket-prices',
                '.vip-packages',
                '.price-display',
                '.event-pricing',
                'img[alt*="price"]',
                'img[src*="price"]',
                '[class*="price"]',
                '[id*="price"]'
            ];
            // Try to screenshot specific elements
            for (const selector of priceAreaSelectors) {
                try {
                    const elements = await page.$$(selector);
                    for (let i = 0; i < Math.min(elements.length, 3); i++) {
                        const element = elements[i];
                        const boundingBox = await element.boundingBox();
                        if (boundingBox && boundingBox.width > 50 && boundingBox.height > 20) {
                            console.log(`📸 Screenshot element: ${selector} (${boundingBox.width}x${boundingBox.height})`);
                            const screenshot = await element.screenshot();
                            screenshots.push(screenshot);
                        }
                    }
                }
                catch (error) {
                    // Continue with next selector if this one fails
                    console.log(`⚠️ Could not screenshot ${selector}:`, error);
                }
            }
            // If no specific elements found, take full page screenshot and crop sections
            if (screenshots.length === 0) {
                console.log('📸 Taking full page screenshot as fallback');
                const fullScreenshot = await page.screenshot({ fullPage: false });
                screenshots.push(fullScreenshot);
            }
            return screenshots;
        }
        catch (error) {
            console.error(`❌ Error taking screenshots: ${error.message}`);
            throw new Error(`Screenshot failed: ${error.message}`);
        }
        finally {
            await page.close();
        }
    }
    /**
     * Extract text from image using OCR
     */
    async extractTextFromImage(imageBuffer) {
        const worker = await createWorker();
        try {
            console.log('🔍 Running OCR on image...');
            // Configure Tesseract for better number recognition
            await worker.setParameters({
                tessedit_char_whitelist: '0123456789R$,.€£¥₹ '
            });
            const { data } = await worker.recognize(imageBuffer);
            console.log(`📝 OCR Text found: "${data.text.trim()}"`);
            console.log(`📊 OCR Confidence: ${data.confidence}%`);
            // Debug: Show all text found
            console.log(`🔍 Full OCR Text (first 500 chars): "${data.text.substring(0, 500)}"`);
            console.log(`🔍 Lines found:`, data.text.split('\n').filter(line => line.trim()).slice(0, 10));
            console.log(`🔍 Raw OCR confidence per word:`, data.words?.slice(0, 20).map((w) => `${w.text}(${w.confidence?.toFixed(0)}%)`) || 'No word data available');
            // Extract prices from OCR text
            const prices = this.extractPricesFromText(data.text);
            return {
                text: data.text.trim(),
                confidence: data.confidence,
                prices,
                currency: this.detectCurrency(data.text),
                error: data.confidence < 30 ? 'Low confidence OCR result' : undefined
            };
        }
        catch (error) {
            console.error(`❌ OCR Error: ${error.message}`);
            return {
                text: '',
                confidence: 0,
                prices: [],
                error: `OCR failed: ${error.message}`
            };
        }
        finally {
            await worker.terminate();
        }
    }
    /**
     * Extract prices from text using regex
     */
    extractPricesFromText(text) {
        const prices = [];
        // Brazilian price patterns
        const brazilianPriceRegex = /R\$\s*(\d{1,3}(?:\.\d{3})*(?:,\d{2})?)/g;
        let match;
        while ((match = brazilianPriceRegex.exec(text)) !== null) {
            const cleanPrice = match[1].replace(/\./g, '').replace(',', '.');
            const price = parseFloat(cleanPrice);
            if (!isNaN(price) && price > 15 && price < 20000) { // Better price range filter
                prices.push(price);
                console.log(`💰 OCR extracted price: R$ ${price} from "${match}"`);
            }
            else {
                console.log(`❌ OCR rejected price: ${price} from "${match}" (out of range)`);
            }
        }
        // USD/EUR price patterns
        if (prices.length === 0) {
            const usdPriceRegex = /[$€£]\s*(\d+(?:[.,]\d{2})?)/g;
            while ((match = usdPriceRegex.exec(text)) !== null) {
                const price = parseFloat(match[1].replace(',', '.'));
                if (!isNaN(price) && price > 1) {
                    prices.push(price);
                }
            }
        }
        console.log(`💰 Extracted ${prices.length} prices from OCR: ${prices.slice(0, 5)}`);
        return [...new Set(prices)].sort((a, b) => a - b); // Remove duplicates and sort
    }
    /**
     * Detect currency from text
     */
    detectCurrency(text) {
        if (text.includes('R$'))
            return 'BRL';
        if (text.includes('$'))
            return 'USD';
        if (text.includes('€'))
            return 'EUR';
        if (text.includes('£'))
            return 'GBP';
        return 'BRL'; // Default for Brazilian sites
    }
    /**
     * Main method to extract prices from a URL using OCR
     */
    async extractPricesFromPage(url) {
        try {
            console.log(`🕷️ Starting OCR price extraction for: ${url}`);
            // Take screenshots
            const screenshots = await this.screenshotPriceAreas(url);
            if (screenshots.length === 0) {
                return {
                    text: '',
                    confidence: 0,
                    prices: [],
                    error: 'No screenshots captured'
                };
            }
            // Run OCR on each screenshot and combine results
            const allResults = [];
            for (let i = 0; i < screenshots.length; i++) {
                console.log(`🔍 Processing screenshot ${i + 1}/${screenshots.length}`);
                const result = await this.extractTextFromImage(screenshots[i]);
                allResults.push(result);
            }
            // Combine all results
            const allPrices = [];
            const allTexts = [];
            let totalConfidence = 0;
            let currency = 'BRL';
            for (const result of allResults) {
                allPrices.push(...result.prices);
                if (result.text.trim()) {
                    allTexts.push(result.text.trim());
                }
                totalConfidence += result.confidence;
                if (result.currency) {
                    currency = result.currency;
                }
            }
            const uniquePrices = [...new Set(allPrices)].sort((a, b) => a - b);
            const avgConfidence = totalConfidence / allResults.length;
            console.log(`📊 Final OCR Results: ${uniquePrices.length} unique prices, avg confidence: ${avgConfidence.toFixed(1)}%`);
            return {
                text: allTexts.join(' | '),
                confidence: avgConfidence,
                prices: uniquePrices,
                currency,
                error: avgConfidence < 30 ? 'Low confidence results' : undefined
            };
        }
        catch (error) {
            console.error(`❌ OCR extraction failed: ${error.message}`);
            return {
                text: '',
                confidence: 0,
                prices: [],
                error: `OCR extraction failed: ${error.message}`
            };
        }
    }
    /**
     * Close the browser
     */
    async close() {
        if (this.browser) {
            console.log('🔴 Closing Puppeteer browser');
            await this.browser.close();
            this.browser = null;
        }
    }
}
// Export singleton instance
export const ocrService = new OCRService();
// Graceful shutdown
process.on('exit', () => {
    ocrService.close();
});
process.on('SIGINT', () => {
    ocrService.close();
    process.exit();
});
//# sourceMappingURL=ocrService.js.map