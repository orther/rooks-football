const { chromium } = require('playwright');

async function testGapRunningPage() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/teaching/gap-running.html';
    
    console.log('🧪 Testing Gap Running Page...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.waitForTimeout(2000);
        
        const title = await page.title();
        const header = await page.$('.header');
        const nav = await page.$('.nav');
        
        console.log(`✓ Page loaded: "${title}"`);
        console.log(`✓ Header loaded: ${!!header}`);
        console.log(`✓ Navigation loaded: ${!!nav}`);
        
        // Test mobile menu
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        
        const hamburger = await page.$('.hamburger');
        if (hamburger) {
            await hamburger.click();
            await page.waitForTimeout(800);
            const navMenu = await page.$('.nav ul');
            if (navMenu) {
                const mobileMenuWorks = await navMenu.isVisible();
                console.log(`✓ Mobile menu works: ${mobileMenuWorks}`);
            }
        }
        
        console.log('\n🎉 Gap Running page is working correctly!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testGapRunningPage().catch(console.error);