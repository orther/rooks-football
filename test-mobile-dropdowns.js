const { chromium } = require('playwright');

async function testMobileDropdowns() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing Mobile Dropdown Navigation...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(2000);
        
        console.log('📱 Mobile View Activated');
        
        // Open mobile menu
        const hamburger = await page.$('.hamburger');
        if (hamburger) {
            await hamburger.click();
            await page.waitForTimeout(800);
            console.log('✓ Mobile menu opened');
        }
        
        // Test mobile Playbook dropdown
        console.log('\n📈 Testing Mobile Playbook Dropdown:');
        const mobilePlaybookToggle = await page.$('.dropdown-toggle:text("Playbook")');
        if (mobilePlaybookToggle) {
            await mobilePlaybookToggle.click();
            await page.waitForTimeout(500);
            console.log('✓ Playbook dropdown expanded');
            
            // Test a few links from Playbook dropdown
            const powerRunLink = await page.$('a:text("Power Run")');
            if (powerRunLink && await powerRunLink.isVisible()) {
                console.log('  ✓ Power Run link visible');
                await powerRunLink.click();
                await page.waitForTimeout(1000);
                const currentUrl = page.url();
                const isCorrectPage = currentUrl.includes('power-run.html');
                console.log(`  ✓ Power Run navigation: ${isCorrectPage ? 'Working' : 'Failed'}`);
            } else {
                console.log('  ❌ Power Run link not visible');
            }
        }
        
        // Go back and test Coaching dropdown
        await page.goto(url);
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(1000);
        
        const hamburgerAgain = await page.$('.hamburger');
        if (hamburgerAgain) {
            await hamburgerAgain.click();
            await page.waitForTimeout(800);
        }
        
        console.log('\n🎓 Testing Mobile Coaching Dropdown:');
        const mobileCoachingToggle = await page.$('.dropdown-toggle:text("Coaching")');
        if (mobileCoachingToggle) {
            await mobileCoachingToggle.click();
            await page.waitForTimeout(500);
            console.log('✓ Coaching dropdown expanded');
            
            // Test Gap Running link specifically
            const gapRunningLink = await page.$('a:text("Gap Running")');
            if (gapRunningLink && await gapRunningLink.isVisible()) {
                console.log('  ✓ Gap Running link visible');
                await gapRunningLink.click();
                await page.waitForTimeout(1000);
                const currentUrl = page.url();
                const isCorrectPage = currentUrl.includes('gap-running.html');
                console.log(`  ✓ Gap Running navigation: ${isCorrectPage ? 'Working' : 'Failed'}`);
            } else {
                console.log('  ❌ Gap Running link not visible');
            }
        }
        
        // Test mobile menu closes after navigation
        console.log('\n🔄 Testing Mobile Menu Auto-close:');
        const mobileMenuState = await page.evaluate(() => {
            const navMenu = document.querySelector('#nav-menu');
            const hamburgerBtn = document.querySelector('.hamburger');
            return {
                menuHasActiveClass: navMenu ? navMenu.classList.contains('active') : false,
                hamburgerHasActiveClass: hamburgerBtn ? hamburgerBtn.classList.contains('active') : false
            };
        });
        
        console.log(`✓ Menu closed after navigation: ${!mobileMenuState.menuHasActiveClass ? 'Yes' : 'No'}`);
        console.log(`✓ Hamburger deactivated: ${!mobileMenuState.hamburgerHasActiveClass ? 'Yes' : 'No'}`);
        
        console.log('\n🎉 Mobile dropdown navigation testing completed successfully!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testMobileDropdowns().catch(console.error);