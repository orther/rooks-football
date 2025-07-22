const { chromium } = require('playwright');

async function testAllFixes() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const pagesToTest = [
        { name: 'Home', url: 'file:///Users/orther/code/rooks-football/index.html' },
        { name: 'Power Run', url: 'file:///Users/orther/code/rooks-football/offense/power-run.html' },
        { name: 'Gap Running', url: 'file:///Users/orther/code/rooks-football/teaching/gap-running.html' }
    ];
    
    console.log('🧪 Testing All Navigation Fixes...\n');
    
    for (const testPage of pagesToTest) {
        console.log(`\n📄 ${testPage.name}:`);
        
        try {
            await page.goto(testPage.url, { waitUntil: 'networkidle', timeout: 8000 });
            await page.waitForTimeout(1000);
            
            // 1. Test hamburger positioning on mobile
            console.log('🍔 Mobile hamburger test:');
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(500);
            
            const hamburger = await page.$('.hamburger');
            if (hamburger) {
                const hamburgerBox = await hamburger.boundingBox();
                const navBox = await page.$eval('nav', el => el.getBoundingClientRect());
                const withinBounds = hamburgerBox.y >= navBox.y && hamburgerBox.y + hamburgerBox.height <= navBox.y + navBox.height;
                console.log(`  ✓ Hamburger within nav bounds: ${withinBounds}`);
            }
            
            // 2. Test logo loading
            console.log('🖼️  Logo test:');
            const logoImg = await page.$('header img, .logo img, img[alt*="logo" i]');
            if (logoImg) {
                const logoLoaded = await page.evaluate((img) => {
                    return img.complete && img.naturalWidth > 0;
                }, logoImg);
                console.log(`  ✓ Logo loads: ${logoLoaded}`);
            }
            
            // 3. Test desktop navigation
            console.log('🖥️  Desktop navigation test:');
            await page.setViewportSize({ width: 1200, height: 800 });
            await page.waitForTimeout(500);
            
            const playbookBtn = await page.$('a[data-section="playbook"]');
            if (playbookBtn) {
                await playbookBtn.click();
                await page.waitForTimeout(300);
                const activeSubNav = await page.$('.nav-section.active[data-section="playbook"]');
                console.log(`  ✓ Section switching works: ${activeSubNav ? 'Yes' : 'No'}`);
            }
            
            // 4. Test mobile dropdown
            console.log('📱 Mobile dropdown test:');
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(500);
            
            // Open mobile menu
            const hamburgerBtn = await page.$('.hamburger');
            if (hamburgerBtn) {
                await hamburgerBtn.click();
                await page.waitForTimeout(800);
                
                // Test coaching dropdown
                const coachingToggle = await page.$('.mobile-nav .dropdown-toggle');
                if (coachingToggle) {
                    const toggleText = await coachingToggle.textContent();
                    console.log(`  Found toggle: "${toggleText}"`);
                    
                    await coachingToggle.click();
                    await page.waitForTimeout(500);
                    
                    const dropdownOpen = await page.$('.mobile-nav .dropdown.mobile-open');
                    console.log(`  ✓ Mobile dropdown works: ${dropdownOpen ? 'Yes' : 'No'}`);
                    
                    if (dropdownOpen) {
                        const dropdownItems = await page.$$('.mobile-nav .dropdown.mobile-open .dropdown-menu li');
                        console.log(`  ✓ Dropdown items: ${dropdownItems.length}`);
                    }
                }
            }
            
        } catch (error) {
            console.log(`  ❌ Error: ${error.message}`);
        }
    }
    
    await browser.close();
    console.log('\n🎉 All fixes tested!');
}

testAllFixes().catch(console.error);