export interface OCRResult {
    text: string;
    confidence: number;
    prices: number[];
    currency?: string;
    error?: string;
}
export declare class OCRService {
    private browser;
    /**
     * Initialize Puppeteer browser
     */
    private getBrowser;
    /**
     * Take screenshot of specific areas that might contain prices
     */
    screenshotPriceAreas(url: string): Promise<Buffer[]>;
    /**
     * Extract text from image using OCR
     */
    extractTextFromImage(imageBuffer: Buffer): Promise<OCRResult>;
    /**
     * Extract prices from text using regex
     */
    private extractPricesFromText;
    /**
     * Detect currency from text
     */
    private detectCurrency;
    /**
     * Main method to extract prices from a URL using OCR
     */
    extractPricesFromPage(url: string): Promise<OCRResult>;
    /**
     * Close the browser
     */
    close(): Promise<void>;
}
export declare const ocrService: OCRService;
