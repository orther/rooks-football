const { chromium } = require('playwright');
const fs = require('fs');

async function investigateNavIssues() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // Test multiple pages at different directory levels
    const pagesToTest = [
        { name: 'Home', url: 'file:///Users/orther/code/rooks-football/index.html' },
        { name: 'Power Run', url: 'file:///Users/orther/code/rooks-football/offense/power-run.html' },
        { name: 'Gap Running', url: 'file:///Users/orther/code/rooks-football/teaching/gap-running.html' },
        { name: 'Defense', url: 'file:///Users/orther/code/rooks-football/defense/index.html' }
    ];
    
    console.log('🔍 Investigating Navigation Issues...\n');
    
    for (const testPage of pagesToTest) {
        console.log(`\n📄 Testing: ${testPage.name}`);
        console.log(`URL: ${testPage.url}`);
        
        try {
            await page.goto(testPage.url, { waitUntil: 'networkidle', timeout: 8000 });
            await page.waitForTimeout(1000);
            
            // Check if page loads properly
            const pageTitle = await page.title();
            console.log(`✓ Page loads: ${pageTitle ? 'Yes' : 'No'} (${pageTitle})`);
            
            // 1. Check for duplicate navigation elements
            console.log('\n🔄 Checking for duplicate navigation:');
            const navElements = await page.$$('nav, .nav');
            console.log(`✓ Navigation elements found: ${navElements.length}`);
            
            const navMainElements = await page.$$('.nav-main');
            console.log(`✓ .nav-main elements: ${navMainElements.length}`);
            
            const navSubElements = await page.$$('.nav-sub');
            console.log(`✓ .nav-sub elements: ${navSubElements.length}`);
            
            const mobileNavElements = await page.$$('.mobile-nav');
            console.log(`✓ .mobile-nav elements: ${mobileNavElements.length}`);
            
            // Check for unstyled lists
            const unstyledLists = await page.$$('ul:not(.nav-main ul):not(.nav-sub ul):not(.mobile-nav)');
            console.log(`✓ Potentially unstyled navigation lists: ${unstyledLists.length}`);
            
            // 2. Check hamburger icon positioning
            console.log('\n🍔 Checking hamburger positioning:');
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(500);
            
            const hamburger = await page.$('.hamburger');
            if (hamburger) {
                const hamburgerBox = await hamburger.boundingBox();
                const navBox = await page.$eval('nav', el => el.getBoundingClientRect());
                
                console.log(`✓ Hamburger position: x=${hamburgerBox.x}, y=${hamburgerBox.y}`);
                console.log(`✓ Nav container: x=${navBox.x}, y=${navBox.y}, height=${navBox.height}`);
                console.log(`✓ Hamburger within nav bounds: ${hamburgerBox.y >= navBox.y && hamburgerBox.y + hamburgerBox.height <= navBox.y + navBox.height ? 'Yes' : 'No'}`);
            } else {
                console.log('❌ Hamburger not found');
            }
            
            // 3. Check logo issues
            console.log('\n🖼️  Checking logo:');
            const logoImg = await page.$('header img, .logo img, img[alt*="logo" i]');
            if (logoImg) {
                const logoSrc = await logoImg.getAttribute('src');
                const logoAlt = await logoImg.getAttribute('alt');
                console.log(`✓ Logo found: src="${logoSrc}", alt="${logoAlt}"`);
                
                // Check if logo loads
                const logoLoaded = await page.evaluate((img) => {
                    return img.complete && img.naturalWidth > 0;
                }, logoImg);
                console.log(`✓ Logo loads: ${logoLoaded ? 'Yes' : 'No'}`);
            } else {
                console.log('❌ Logo not found');
            }
            
            // 4. Test desktop navigation on larger screen
            console.log('\n🖥️  Testing desktop navigation:');
            await page.setViewportSize({ width: 1200, height: 800 });
            await page.waitForTimeout(500);
            
            // Check if main nav is visible
            const mainNavVisible = await page.evaluate(() => {
                const mainNav = document.querySelector('.nav-main');
                return mainNav ? window.getComputedStyle(mainNav).display !== 'none' : false;
            });
            console.log(`✓ Main nav visible on desktop: ${mainNavVisible}`);
            
            // Test section switching
            const playbookLink = await page.$('a[data-section="playbook"]');
            if (playbookLink) {
                await playbookLink.click();
                await page.waitForTimeout(300);
                
                const activeSubNav = await page.$('.nav-section.active[data-section="playbook"]');
                console.log(`✓ Section switching works: ${activeSubNav ? 'Yes' : 'No'}`);
                
                // Test sub-nav links
                const subNavLinks = await page.$$('.nav-section.active a');
                console.log(`✓ Sub-nav links found: ${subNavLinks.length}`);
                
                if (subNavLinks.length > 0) {
                    const firstLink = subNavLinks[0];
                    const linkHref = await firstLink.getAttribute('href');
                    const linkText = await firstLink.textContent();
                    console.log(`✓ First sub-nav link: "${linkText}" -> "${linkHref}"`);
                    
                    // Check if link is valid (not empty or just #)
                    const isValidLink = linkHref && linkHref !== '#' && linkHref.trim() !== '';
                    console.log(`✓ Link is valid: ${isValidLink ? 'Yes' : 'No'}`);
                }
            }
            
            // 5. Check mobile navigation functionality
            console.log('\n📱 Testing mobile navigation:');
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(500);
            
            const hamburgerBtn = await page.$('.hamburger');
            if (hamburgerBtn) {
                await hamburgerBtn.click();
                await page.waitForTimeout(800);
                
                const mobileMenuOpen = await page.evaluate(() => {
                    const menu = document.querySelector('.mobile-nav');
                    return menu && menu.classList.contains('active');
                });
                console.log(`✓ Mobile menu opens: ${mobileMenuOpen}`);
                
                // Test mobile dropdown
                const coachingToggle = await page.$('.mobile-nav .dropdown-toggle:has-text("Coaching")');
                if (coachingToggle) {
                    await coachingToggle.click();
                    await page.waitForTimeout(500);
                    
                    const dropdownOpen = await page.evaluate(() => {
                        const dropdown = document.querySelector('.mobile-nav .dropdown');
                        return dropdown && dropdown.classList.contains('mobile-open');
                    });
                    console.log(`✓ Mobile dropdown works: ${dropdownOpen}`);
                }
            }
            
        } catch (error) {
            console.log(`❌ Error testing ${testPage.name}: ${error.message}`);
        }
    }
    
    await browser.close();
    console.log('\n🏁 Investigation completed!');
}

investigateNavIssues().catch(console.error);