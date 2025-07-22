const { chromium } = require('playwright');

async function checkDuplicateNav() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/teaching/gap-running.html';
    
    console.log('🔍 Checking for actual duplicate navigation elements...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.waitForTimeout(1000);
        
        // Check for specific navigation-related duplicates
        console.log('📊 Navigation Element Count:');
        
        const navCount = await page.$$eval('nav', els => els.length);
        console.log(`nav elements: ${navCount}`);
        
        const navClassCount = await page.$$eval('.nav', els => els.length);
        console.log(`.nav class elements: ${navClassCount}`);
        
        const navMainCount = await page.$$eval('.nav-main', els => els.length);
        console.log(`.nav-main elements: ${navMainCount}`);
        
        const navSubCount = await page.$$eval('.nav-sub', els => els.length);
        console.log(`.nav-sub elements: ${navSubCount}`);
        
        const mobileNavCount = await page.$$eval('.mobile-nav', els => els.length);
        console.log(`.mobile-nav elements: ${mobileNavCount}`);
        
        const hamburgerCount = await page.$$eval('.hamburger', els => els.length);
        console.log(`.hamburger elements: ${hamburgerCount}`);
        
        // Check if there are any navigation lists outside the expected structure
        const navListsInMain = await page.$$eval('.nav-main ul', els => els.length);
        console.log(`.nav-main ul: ${navListsInMain}`);
        
        const navListsInSub = await page.$$eval('.nav-sub ul', els => els.length);
        console.log(`.nav-sub ul: ${navListsInSub}`);
        
        const mobileNavLists = await page.$$eval('.mobile-nav', els => els.length);
        console.log(`.mobile-nav: ${mobileNavLists}`);
        
        // Check for any rogue navigation lists outside these containers
        const rogueNavLists = await page.$$eval('nav ul:not(.nav-main ul):not(.nav-sub ul):not(.mobile-nav)', els => els.length);
        console.log(`Rogue nav ul elements: ${rogueNavLists}`);
        
        if (rogueNavLists > 0) {
            console.log('\n❌ Found rogue navigation lists!');
            const rogueListsHTML = await page.$$eval('nav ul:not(.nav-main ul):not(.nav-sub ul):not(.mobile-nav)', els => 
                els.map(el => el.outerHTML.substring(0, 100) + '...')
            );
            rogueListsHTML.forEach((html, i) => {
                console.log(`Rogue list ${i + 1}: ${html}`);
            });
        } else {
            console.log('\n✅ No duplicate navigation lists found!');
        }
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

checkDuplicateNav().catch(console.error);