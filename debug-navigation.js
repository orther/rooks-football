// Debug navigation loading issues in V2 site
const { chromium } = require('playwright');

async function debugNavigation() {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();
    
    // Listen for console messages and errors
    page.on('console', msg => {
        console.log(`🔍 Console ${msg.type()}: ${msg.text()}`);
    });
    
    page.on('pageerror', error => {
        console.log(`❌ Page Error: ${error.message}`);
    });
    
    try {
        console.log('🚀 Loading V2 homepage...');
        await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
        
        // Check if navigation placeholder exists
        const navPlaceholder = await page.locator('#navigation-placeholder').count();
        console.log(`📍 Navigation placeholder found: ${navPlaceholder > 0 ? 'YES' : 'NO'}`);
        
        // Check if navigation HTML was generated
        const navContent = await page.locator('#navigation-placeholder').innerHTML();
        console.log(`📝 Navigation content length: ${navContent.length} characters`);
        
        if (navContent.length > 0) {
            console.log('✅ Navigation HTML was generated');
            console.log('First 200 chars:', navContent.substring(0, 200));
        } else {
            console.log('❌ Navigation HTML is empty');
        }
        
        // Check if navigation elements are visible
        const navElements = await page.locator('nav[role="navigation"]').count();
        console.log(`🧭 Navigation elements found: ${navElements}`);
        
        // Check if scripts loaded properly
        const scriptsStatus = await page.evaluate(() => {
            return {
                V2Navigation: typeof window.V2Navigation !== 'undefined',
                V2_PAGE_CONFIGS: typeof window.V2_PAGE_CONFIGS !== 'undefined',
                RooksAccessibleNav: typeof window.RooksAccessibleNav !== 'undefined'
            };
        });
        console.log('📚 Scripts loaded:', scriptsStatus);
        
        // Check for any visual navigation elements
        const visibleNavItems = await page.locator('a, button').count();
        console.log(`👀 Visible navigation items: ${visibleNavItems}`);
        
        // Take screenshot for visual debugging
        await page.screenshot({ path: 'debug-nav-homepage.png', fullPage: true });
        console.log('📸 Screenshot saved as debug-nav-homepage.png');
        
        // Test offense page as well
        console.log('\n🚀 Testing offense page...');
        await page.goto('http://localhost:3000/v2/offense/', { waitUntil: 'networkidle' });
        
        const offenseNavContent = await page.locator('#navigation-placeholder').innerHTML();
        console.log(`📝 Offense navigation content length: ${offenseNavContent.length} characters`);
        
        await page.screenshot({ path: 'debug-nav-offense.png', fullPage: true });
        console.log('📸 Offense screenshot saved as debug-nav-offense.png');
        
    } catch (error) {
        console.error('❌ Debug error:', error);
    } finally {
        await browser.close();
    }
}

debugNavigation();