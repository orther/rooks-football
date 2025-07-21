const { chromium } = require('playwright');

async function testDropdownNavigation() {
    const browser = await chromium.launch({ headless: false, slowMo: 500 });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing New Dropdown Navigation System...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.waitForTimeout(2000);
        
        console.log('✅ Page loaded successfully');
        
        // Test desktop dropdown functionality
        console.log('\n🖥️  Testing Desktop Dropdowns:');
        
        // Test Playbook dropdown
        const playbookDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Playbook"))');
        if (playbookDropdown) {
            console.log('✓ Playbook dropdown found');
            
            // Hover over Playbook to open dropdown
            await playbookDropdown.hover();
            await page.waitForTimeout(500);
            
            const dropdownMenu = await playbookDropdown.$('.dropdown-menu');
            const isVisible = await dropdownMenu.isVisible();
            console.log(`✓ Playbook dropdown opens on hover: ${isVisible}`);
            
            // Check if individual plays are accessible
            const powerRunLink = await dropdownMenu.$('a:text("Power Run")');
            const quickSlantLink = await dropdownMenu.$('a:text("Quick Slant")');
            const zoneDefenseLink = await dropdownMenu.$('a:text("4-4 Zone")');
            
            console.log(`✓ Power Run link found: ${!!powerRunLink}`);
            console.log(`✓ Quick Slant link found: ${!!quickSlantLink}`);
            console.log(`✓ 4-4 Zone defense link found: ${!!zoneDefenseLink}`);
        }
        
        // Test Coaching dropdown
        const coachingDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Coaching"))');
        if (coachingDropdown) {
            console.log('✓ Coaching dropdown found');
            
            await coachingDropdown.hover();
            await page.waitForTimeout(500);
            
            const dropdownMenu = await coachingDropdown.$('.dropdown-menu');
            const isVisible = await dropdownMenu.isVisible();
            console.log(`✓ Coaching dropdown opens on hover: ${isVisible}`);
            
            const gapRunningLink = await dropdownMenu.$('a:text("Gap Running")');
            const handoffLink = await dropdownMenu.$('a:text("QB-RB Handoff")');
            
            console.log(`✓ Gap Running link found: ${!!gapRunningLink}`);
            console.log(`✓ QB-RB Handoff link found: ${!!handoffLink}`);
        }
        
        // Test mobile navigation
        console.log('\n📱 Testing Mobile Dropdowns:');
        
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        
        const hamburger = await page.$('.hamburger');
        if (hamburger) {
            // Open mobile menu
            await hamburger.click();
            await page.waitForTimeout(800);
            
            const navMenu = await page.$('.nav ul');
            const mobileMenuVisible = await navMenu.isVisible();
            console.log(`✓ Mobile menu opens: ${mobileMenuVisible}`);
            
            if (mobileMenuVisible) {
                // Test mobile dropdown toggle
                const mobilePlaybookToggle = await navMenu.$('.dropdown-toggle:text("Playbook")');
                if (mobilePlaybookToggle) {
                    console.log('✓ Mobile Playbook dropdown toggle found');
                    
                    await mobilePlaybookToggle.click();
                    await page.waitForTimeout(500);
                    
                    const playbook = await mobilePlaybookToggle.evaluateHandle(el => el.closest('.dropdown'));
                    const hasOpenClass = await playbook.evaluate(el => el.classList.contains('mobile-open'));
                    console.log(`✓ Mobile Playbook dropdown opens on click: ${hasOpenClass}`);
                    
                    if (hasOpenClass) {
                        const mobilePowerRun = await navMenu.$('a:text("Power Run")');
                        const mobileVisible = await mobilePowerRun.isVisible();
                        console.log(`✓ Mobile Power Run link visible: ${mobileVisible}`);
                    }
                }
            }
        }
        
        console.log('\n🎉 Navigation system testing completed successfully!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testDropdownNavigation().catch(console.error);