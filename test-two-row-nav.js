const { chromium } = require('playwright');

async function testTwoRowNavigation() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing Two-Row Navigation System...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(2000);
        
        console.log('🖥️  Desktop Navigation Structure:');
        
        // Check main navigation row
        const mainNavExists = await page.$('.nav-main') !== null;
        console.log(`✓ Main navigation row: ${mainNavExists ? 'Present' : 'Missing'}`);
        
        // Check sub navigation row
        const subNavExists = await page.$('.nav-sub') !== null;
        console.log(`✓ Sub navigation row: ${subNavExists ? 'Present' : 'Missing'}`);
        
        // Count main navigation items
        const mainNavItems = await page.$$('.nav-main ul li a');
        console.log(`✓ Main nav items: ${mainNavItems.length}`);
        
        // Test section switching
        console.log('\n📋 Testing Section Switching:');
        
        // Click Playbook section
        const playbookBtn = await page.$('a[data-section="playbook"]');
        if (playbookBtn) {
            await playbookBtn.click();
            await page.waitForTimeout(500);
            
            // Check active state
            const isActive = await page.$('.nav-main a.active');
            const activeText = isActive ? await isActive.textContent() : '';
            console.log(`✓ Playbook active: ${activeText.includes('Playbook')}`);
            
            // Check sub-nav visibility
            const activeSubNav = await page.$('.nav-section.active[data-section="playbook"]');
            console.log(`✓ Playbook sub-nav visible: ${activeSubNav !== null}`);
            
            // Count sub-nav items
            const subNavItems = await page.$$('.nav-section.active[data-section="playbook"] a');
            console.log(`✓ Playbook sub-items: ${subNavItems.length}`);
        }
        
        // Switch to Coaching
        const coachingBtn = await page.$('a[data-section="coaching"]');
        if (coachingBtn) {
            await coachingBtn.click();
            await page.waitForTimeout(500);
            
            // Check previous section deactivated
            const playbookStillActive = await page.$('.nav-section.active[data-section="playbook"]');
            console.log(`✓ Previous section deactivated: ${playbookStillActive === null}`);
            
            // Check coaching section active
            const coachingActive = await page.$('.nav-section.active[data-section="coaching"]');
            console.log(`✓ Coaching sub-nav visible: ${coachingActive !== null}`);
        }
        
        // Test navigation functionality
        console.log('\n🔗 Testing Navigation Links:');
        
        // Test Gap Running link
        const gapRunningLink = await page.$('a[href*="gap-running"]');
        if (gapRunningLink) {
            await gapRunningLink.click();
            await page.waitForTimeout(1000);
            const currentUrl = page.url();
            console.log(`✓ Gap Running navigation: ${currentUrl.includes('gap-running') ? 'Working' : 'Failed'}`);
        }
        
        // Test mobile compatibility
        console.log('\n📱 Testing Mobile Compatibility:');
        await page.goto(url);
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(1000);
        
        // Check desktop nav hidden on mobile
        const desktopHidden = await page.evaluate(() => {
            const mainNav = document.querySelector('.nav-main');
            const subNav = document.querySelector('.nav-sub');
            const mainStyle = window.getComputedStyle(mainNav);
            const subStyle = window.getComputedStyle(subNav);
            return mainStyle.display === 'none' && subStyle.display === 'none';
        });
        console.log(`✓ Desktop nav hidden on mobile: ${desktopHidden}`);
        
        // Test hamburger menu
        const hamburgerVisible = await page.evaluate(() => {
            const hamburger = document.querySelector('.hamburger');
            return window.getComputedStyle(hamburger).display === 'flex';
        });
        console.log(`✓ Hamburger menu visible: ${hamburgerVisible}`);
        
        // Test mobile menu functionality
        const hamburger = await page.$('.hamburger');
        if (hamburger) {
            await hamburger.click();
            await page.waitForTimeout(800);
            
            const mobileMenuOpen = await page.evaluate(() => {
                const menu = document.querySelector('#nav-menu');
                return menu && menu.classList.contains('active');
            });
            console.log(`✓ Mobile menu opens: ${mobileMenuOpen}`);
            
            // Test mobile dropdown
            const coachingToggle = await page.$('.dropdown-toggle:has-text("Coaching")');
            if (coachingToggle) {
                await coachingToggle.click();
                await page.waitForTimeout(500);
                
                const gapRunningMobile = await page.$('a:has-text("Gap Running")');
                const isVisible = gapRunningMobile && await gapRunningMobile.isVisible();
                console.log(`✓ Mobile dropdown works: ${isVisible}`);
                
                if (isVisible) {
                    await gapRunningMobile.click();
                    await page.waitForTimeout(1000);
                    const mobileUrl = page.url();
                    console.log(`✓ Mobile Gap Running link: ${mobileUrl.includes('gap-running') ? 'Working' : 'Failed'}`);
                }
            }
        }
        
        console.log('\n🎉 Two-row navigation testing completed!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
        console.log(error.stack);
    }
    
    await browser.close();
}

testTwoRowNavigation().catch(console.error);