// Quick test for offense page navigation
const { chromium } = require('playwright');

async function testOffenseNav() {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    
    try {
        console.log('🚀 Testing offense page navigation...');
        await page.goto('http://localhost:3000/v2/offense/', { timeout: 10000 });
        
        // Check if navigation was generated
        const navContent = await page.locator('#navigation-placeholder').innerHTML();
        console.log(`📝 Offense navigation content: ${navContent.length > 0 ? 'GENERATED' : 'EMPTY'}`);
        
        // Check scripts loaded
        const scriptsStatus = await page.evaluate(() => {
            return {
                V2Navigation: typeof window.V2Navigation !== 'undefined'
            };
        });
        console.log('📚 V2Navigation loaded:', scriptsStatus.V2Navigation);
        
        if (scriptsStatus.V2Navigation) {
            console.log('✅ Offense navigation is working');
        } else {
            console.log('❌ Offense navigation scripts not loading');
        }
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        await browser.close();
    }
}

testOffenseNav();