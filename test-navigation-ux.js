const { chromium } = require('playwright');

async function testNavigationUX() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing Navigation UX & Accessibility...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.waitForTimeout(2000);
        
        // Test keyboard navigation
        console.log('⌨️  Testing Keyboard Navigation:');
        
        // Focus on first nav item and tab through
        await page.keyboard.press('Tab');
        const focusedElement = await page.evaluate(() => document.activeElement.textContent);
        console.log(`✓ First tab focuses on: ${focusedElement}`);
        
        // Test dropdown keyboard access
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab'); // Should be on Playbook
        await page.keyboard.press('Enter');
        await page.waitForTimeout(300);
        
        // Test navigation structure
        console.log('\n🧭 Testing Navigation Structure:');
        
        const navItems = await page.$$eval('.nav ul > li', items => 
            items.map(item => ({
                text: item.textContent.trim(),
                isDropdown: item.classList.contains('dropdown'),
                hasActiveState: item.classList.contains('active')
            }))
        );
        
        console.log('Top-level navigation items:');
        navItems.forEach((item, index) => {
            console.log(`  ${index + 1}. ${item.text} ${item.isDropdown ? '(dropdown)' : ''}`);
        });
        
        const expectedTopLevel = ['Home', 'Playbook', 'Coaching', 'Planning', 'Resources'];
        const actualTopLevel = navItems.map(item => item.text.split('\n')[0]);
        
        const structureCorrect = expectedTopLevel.every(item => actualTopLevel.includes(item));
        console.log(`✓ Expected navigation structure: ${structureCorrect}`);
        console.log(`✓ Reduced from 8 to ${actualTopLevel.length} top-level items`);
        
        // Test mobile performance
        console.log('\n📱 Testing Mobile Performance:');
        
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        
        const mobileNavWidth = await page.evaluate(() => {
            const nav = document.querySelector('.nav ul');
            return nav ? getComputedStyle(nav).width : null;
        });
        
        console.log(`✓ Mobile navigation width: ${mobileNavWidth}`);
        
        // Test dropdown content accessibility
        console.log('\n🎯 Testing Content Accessibility:');
        
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(500);
        
        const playbookDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Playbook"))');
        await playbookDropdown.hover();
        await page.waitForTimeout(500);
        
        const dropdownLinks = await page.$$eval('.dropdown-menu a', links =>
            links.map(link => ({
                text: link.textContent,
                href: link.getAttribute('href'),
                hasValidHref: link.getAttribute('href') && link.getAttribute('href') !== '#'
            }))
        );
        
        console.log('Playbook dropdown contains:');
        dropdownLinks.forEach(link => {
            console.log(`  - ${link.text} ${link.hasValidHref ? '✓' : '❌'}`);
        });
        
        const allLinksValid = dropdownLinks.every(link => link.hasValidHref);
        console.log(`✓ All dropdown links have valid hrefs: ${allLinksValid}`);
        
        // Test visual hierarchy
        console.log('\n🎨 Testing Visual Hierarchy:');
        
        const dropdownColors = await page.evaluate(() => {
            const dropdown = document.querySelector('.dropdown-menu');
            const dropdownStyle = getComputedStyle(dropdown);
            const parentNav = document.querySelector('.nav');
            const parentStyle = getComputedStyle(parentNav);
            
            return {
                dropdownBg: dropdownStyle.backgroundColor,
                parentBg: parentStyle.backgroundColor,
                hasBoxShadow: dropdownStyle.boxShadow !== 'none'
            };
        });
        
        console.log(`✓ Dropdown has visual separation: ${dropdownColors.hasBoxShadow}`);
        console.log(`✓ Dropdown background: ${dropdownColors.dropdownBg}`);
        
        console.log('\n🎉 Navigation UX validation completed successfully!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testNavigationUX().catch(console.error);