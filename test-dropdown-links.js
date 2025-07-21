const { chromium } = require('playwright');

async function testDropdownLinks() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/index.html';
    
    console.log('🧪 Testing All Dropdown Navigation Links...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(2000);
        
        // Test Playbook dropdown links
        console.log('📈 Testing Playbook Dropdown Links:');
        const playbookDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Playbook"))');
        await playbookDropdown.hover();
        await page.waitForTimeout(500);
        
        const playbookLinks = [
            { name: 'Offense', url: 'offense/' },
            { name: 'Power Run', url: 'offense/power-run.html' },
            { name: 'Quick Slant', url: 'offense/quick-slant.html' },
            { name: 'Deep Post', url: 'offense/deep-post.html' },
            { name: 'Sweep Right', url: 'offense/sweep-right.html' },
            { name: 'Pick Play', url: 'offense/pick-play.html' },
            { name: 'Defense', url: 'defense/' },
            { name: '4-4 Zone', url: 'defense/basic-44-zone.html' },
            { name: 'Goal Line', url: 'defense/goal-line-defense.html' },
            { name: 'Prevent', url: 'defense/prevent-defense.html' }
        ];
        
        for (const link of playbookLinks) {
            try {
                const linkElement = await page.$(`a:text("${link.name}")`);
                if (linkElement) {
                    await linkElement.click();
                    await page.waitForTimeout(1000);
                    const currentUrl = page.url();
                    const isCorrectPage = currentUrl.includes(link.url);
                    console.log(`  ✓ ${link.name}: ${isCorrectPage ? 'Working' : 'Failed'}`);
                    
                    // Go back to home page for next test
                    await page.goto(url);
                    await page.setViewportSize({ width: 1200, height: 800 });
                    await page.waitForTimeout(1000);
                    
                    // Re-hover over Playbook
                    const playbookDropdownAgain = await page.$('.dropdown:has(.dropdown-toggle:text("Playbook"))');
                    if (playbookDropdownAgain) {
                        await playbookDropdownAgain.hover();
                        await page.waitForTimeout(300);
                    }
                } else {
                    console.log(`  ❌ ${link.name}: Link not found`);
                }
            } catch (error) {
                console.log(`  ❌ ${link.name}: Error - ${error.message}`);
            }
        }
        
        // Test Coaching dropdown links
        console.log('\n🎓 Testing Coaching Dropdown Links:');
        await page.goto(url);
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(1000);
        
        const coachingDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Coaching"))');
        await coachingDropdown.hover();
        await page.waitForTimeout(500);
        
        const coachingLinks = [
            { name: 'Teaching Overview', url: 'teaching/' },
            { name: '3-Step Drop', url: 'teaching/three-step-drop.html' },
            { name: 'QB-RB Handoff', url: 'teaching/qb-rb-handoff.html' },
            { name: 'Gap Running', url: 'teaching/gap-running.html' }
        ];
        
        for (const link of coachingLinks) {
            try {
                const linkElement = await page.$(`a:text("${link.name}")`);
                if (linkElement) {
                    await linkElement.click();
                    await page.waitForTimeout(1000);
                    const currentUrl = page.url();
                    const isCorrectPage = currentUrl.includes(link.url);
                    console.log(`  ✓ ${link.name}: ${isCorrectPage ? 'Working' : 'Failed'}`);
                    
                    // Go back to home page for next test
                    await page.goto(url);
                    await page.setViewportSize({ width: 1200, height: 800 });
                    await page.waitForTimeout(1000);
                    
                    // Re-hover over Coaching
                    const coachingDropdownAgain = await page.$('.dropdown:has(.dropdown-toggle:text("Coaching"))');
                    if (coachingDropdownAgain) {
                        await coachingDropdownAgain.hover();
                        await page.waitForTimeout(300);
                    }
                } else {
                    console.log(`  ❌ ${link.name}: Link not found`);
                }
            } catch (error) {
                console.log(`  ❌ ${link.name}: Error - ${error.message}`);
            }
        }
        
        // Test Planning dropdown links
        console.log('\n📅 Testing Planning Dropdown Links:');
        await page.goto(url);
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(1000);
        
        const planningDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Planning"))');
        await planningDropdown.hover();
        await page.waitForTimeout(500);
        
        const planningLinks = [
            { name: 'Practice Plans', url: 'practice/' },
            { name: 'Game Day Guide', url: 'gameday/' },
            { name: 'Rules', url: 'rules/' }
        ];
        
        for (const link of planningLinks) {
            try {
                const linkElement = await page.$(`a:text("${link.name}")`);
                if (linkElement) {
                    await linkElement.click();
                    await page.waitForTimeout(1000);
                    const currentUrl = page.url();
                    const isCorrectPage = currentUrl.includes(link.url);
                    console.log(`  ✓ ${link.name}: ${isCorrectPage ? 'Working' : 'Failed'}`);
                    
                    // Go back to home page for next test
                    await page.goto(url);
                    await page.setViewportSize({ width: 1200, height: 800 });
                    await page.waitForTimeout(1000);
                    
                    // Re-hover over Planning
                    const planningDropdownAgain = await page.$('.dropdown:has(.dropdown-toggle:text("Planning"))');
                    if (planningDropdownAgain) {
                        await planningDropdownAgain.hover();
                        await page.waitForTimeout(300);
                    }
                } else {
                    console.log(`  ❌ ${link.name}: Link not found`);
                }
            } catch (error) {
                console.log(`  ❌ ${link.name}: Error - ${error.message}`);
            }
        }
        
        // Test Resources dropdown links
        console.log('\n📄 Testing Resources Dropdown Links:');
        await page.goto(url);
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(1000);
        
        const resourcesDropdown = await page.$('.dropdown:has(.dropdown-toggle:text("Resources"))');
        await resourcesDropdown.hover();
        await page.waitForTimeout(500);
        
        const resourcesLinks = [
            { name: 'Print Materials', url: 'print/' },
            { name: 'Complete Playsheet', url: 'print/complete-playsheet.html' },
            { name: 'Offensive Sheet', url: 'print/offensive-sheet.html' },
            { name: 'Defensive Sheet', url: 'print/defensive-sheet.html' }
        ];
        
        for (const link of resourcesLinks) {
            try {
                const linkElement = await page.$(`a:text("${link.name}")`);
                if (linkElement) {
                    await linkElement.click();
                    await page.waitForTimeout(1000);
                    const currentUrl = page.url();
                    const isCorrectPage = currentUrl.includes(link.url);
                    console.log(`  ✓ ${link.name}: ${isCorrectPage ? 'Working' : 'Failed'}`);
                    
                    // Go back to home page for next test
                    await page.goto(url);
                    await page.setViewportSize({ width: 1200, height: 800 });
                    await page.waitForTimeout(1000);
                    
                    // Re-hover over Resources
                    const resourcesDropdownAgain = await page.$('.dropdown:has(.dropdown-toggle:text("Resources"))');
                    if (resourcesDropdownAgain) {
                        await resourcesDropdownAgain.hover();
                        await page.waitForTimeout(300);
                    }
                } else {
                    console.log(`  ❌ ${link.name}: Link not found`);
                }
            } catch (error) {
                console.log(`  ❌ ${link.name}: Error - ${error.message}`);
            }
        }
        
        console.log('\n🎉 Dropdown navigation testing completed successfully!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
    }
    
    await browser.close();
}

testDropdownLinks().catch(console.error);