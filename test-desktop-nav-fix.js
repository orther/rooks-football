const { chromium } = require('playwright');

async function testDesktopNavFix() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing Desktop Navigation Fix...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(1000);
        
        console.log('🖥️  Desktop View (1200px width):');
        
        // Check if mobile nav is hidden
        const mobileNavVisible = await page.evaluate(() => {
            const mobileNav = document.querySelector('.mobile-nav');
            return mobileNav ? window.getComputedStyle(mobileNav).display !== 'none' : false;
        });
        console.log(`✓ Mobile nav visible on desktop: ${mobileNavVisible ? 'YES (BAD)' : 'NO (GOOD)'}`);
        
        // Check if hamburger is hidden
        const hamburgerVisible = await page.evaluate(() => {
            const hamburger = document.querySelector('.hamburger');
            return hamburger ? window.getComputedStyle(hamburger).display !== 'none' : false;
        });
        console.log(`✓ Hamburger visible on desktop: ${hamburgerVisible ? 'YES (BAD)' : 'NO (GOOD)'}`);
        
        // Check if nav overlay is hidden
        const overlayVisible = await page.evaluate(() => {
            const overlay = document.querySelector('.nav-overlay');
            return overlay ? window.getComputedStyle(overlay).display !== 'none' : false;
        });
        console.log(`✓ Nav overlay visible on desktop: ${overlayVisible ? 'YES (BAD)' : 'NO (GOOD)'}`);
        
        // Check if desktop nav is visible
        const mainNavVisible = await page.evaluate(() => {
            const mainNav = document.querySelector('.nav-main');
            return mainNav ? window.getComputedStyle(mainNav).display !== 'none' : false;
        });
        console.log(`✓ Main nav visible on desktop: ${mainNavVisible ? 'YES (GOOD)' : 'NO (BAD)'}`);
        
        const subNavVisible = await page.evaluate(() => {
            const subNav = document.querySelector('.nav-sub');
            return subNav ? window.getComputedStyle(subNav).display !== 'none' : false;
        });
        console.log(`✓ Sub nav visible on desktop: ${subNavVisible ? 'YES (GOOD)' : 'NO (BAD)'}`);
        
        // Test mobile view to ensure mobile nav still works
        console.log('\n📱 Mobile View (375px width):');
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        
        const mobileNavVisibleOnMobile = await page.evaluate(() => {
            const mobileNav = document.querySelector('.mobile-nav');
            return mobileNav ? window.getComputedStyle(mobileNav).display !== 'none' : false;
        });
        console.log(`✓ Mobile nav visible on mobile: ${mobileNavVisibleOnMobile ? 'YES (GOOD)' : 'NO (BAD)'}`);
        
        const hamburgerVisibleOnMobile = await page.evaluate(() => {
            const hamburger = document.querySelector('.hamburger');
            return hamburger ? window.getComputedStyle(hamburger).display !== 'none' : false;
        });
        console.log(`✓ Hamburger visible on mobile: ${hamburgerVisibleOnMobile ? 'YES (GOOD)' : 'NO (BAD)'}`);
        
        const mainNavVisibleOnMobile = await page.evaluate(() => {
            const mainNav = document.querySelector('.nav-main');
            return mainNav ? window.getComputedStyle(mainNav).display !== 'none' : false;
        });
        console.log(`✓ Main nav visible on mobile: ${mainNavVisibleOnMobile ? 'YES (BAD)' : 'NO (GOOD)'}`);
        
        // Summary
        console.log('\n📊 Fix Status:');
        const desktopClean = !mobileNavVisible && !hamburgerVisible && !overlayVisible && mainNavVisible && subNavVisible;
        const mobileWorks = mobileNavVisibleOnMobile && hamburgerVisibleOnMobile && !mainNavVisibleOnMobile;
        
        console.log(`✓ Desktop navigation clean: ${desktopClean ? 'YES ✅' : 'NO ❌'}`);
        console.log(`✓ Mobile navigation works: ${mobileWorks ? 'YES ✅' : 'NO ❌'}`);
        console.log(`✓ Overall fix successful: ${desktopClean && mobileWorks ? 'YES ✅' : 'NO ❌'}`);
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testDesktopNavFix().catch(console.error);