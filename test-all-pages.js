const { chromium } = require('playwright');

// Comprehensive page list
const ALL_PAGES = [
    // Root level
    '/index.html',
    
    // Offense section  
    '/offense/index.html',
    '/offense/power-run.html',
    '/offense/quick-slant.html', 
    '/offense/deep-post.html',
    '/offense/sweep-right.html',
    '/offense/pick-play.html',
    
    // Defense section
    '/defense/index.html',
    '/defense/basic-44-zone.html',
    '/defense/goal-line-defense.html',
    '/defense/prevent-defense.html',
    
    // Teaching section
    '/teaching/index.html',
    '/teaching/three-step-drop.html',
    '/teaching/qb-rb-handoff.html',
    
    // Other sections
    '/practice/index.html',
    '/gameday/index.html',
    '/rules/index.html',
    '/print/index.html',
    '/print/complete-playsheet.html',
    '/print/offensive-sheet.html', 
    '/print/defensive-sheet.html'
];

const BASE_URL = 'file:///Users/orther/code/rooks-football';

async function testAllPages() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const results = {
        working: [],
        failed: []
    };
    
    console.log('🧪 Testing All Pages Comprehensive...\n');
    
    for (const pagePath of ALL_PAGES) {
        const url = BASE_URL + pagePath;
        
        try {
            await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
            await page.waitForTimeout(2000);
            
            const title = await page.title();
            const header = await page.$('.header');
            const nav = await page.$('.nav');
            
            // Test mobile menu
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(500);
            
            const hamburger = await page.$('.hamburger');
            let mobileMenuWorks = false;
            
            if (hamburger) {
                await hamburger.click();
                await page.waitForTimeout(800);
                const navMenu = await page.$('.nav ul');
                if (navMenu) {
                    mobileMenuWorks = await navMenu.isVisible();
                }
            }
            
            await page.setViewportSize({ width: 1200, height: 800 });
            
            const status = `${title ? '✓' : '❌'} ${header ? '✓' : '❌'} ${nav ? '✓' : '❌'} ${mobileMenuWorks ? '✓' : '❌'}`;
            console.log(`${pagePath.padEnd(35)} ${status}`);
            
            if (title && header && nav && mobileMenuWorks) {
                results.working.push(pagePath);
            } else {
                results.failed.push({
                    page: pagePath,
                    issues: {
                        title: !title,
                        header: !header,
                        nav: !nav,
                        mobileMenu: !mobileMenuWorks
                    }
                });
            }
            
        } catch (error) {
            console.log(`${pagePath.padEnd(35)} ❌ ERROR: ${error.message}`);
            results.failed.push({
                page: pagePath,
                error: error.message
            });
        }
    }
    
    await browser.close();
    
    console.log('\n' + '='.repeat(80));
    console.log('📊 COMPREHENSIVE TEST RESULTS');
    console.log('='.repeat(80));
    
    console.log(`\n✅ WORKING PAGES: ${results.working.length}/${ALL_PAGES.length}`);
    if (results.failed.length === 0) {
        console.log('🎉 ALL PAGES WORKING PERFECTLY!');
    } else {
        console.log(`\n❌ FAILED PAGES: ${results.failed.length}`);
        results.failed.forEach(failure => {
            if (failure.error) {
                console.log(`  - ${failure.page}: ${failure.error}`);
            } else {
                const issues = [];
                if (failure.issues.title) issues.push('no title');
                if (failure.issues.header) issues.push('no header');
                if (failure.issues.nav) issues.push('no nav');
                if (failure.issues.mobileMenu) issues.push('no mobile menu');
                console.log(`  - ${failure.page}: ${issues.join(', ')}`);
            }
        });
    }
    
    console.log('\n='.repeat(80));
    console.log(`Legend: Title | Header | Nav | Mobile`);
    console.log('='.repeat(80));
    
    return results;
}

testAllPages().catch(console.error);