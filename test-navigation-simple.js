const { chromium } = require('playwright');

// Key pages to test
const PAGES_TO_TEST = [
    '/index.html',
    '/offense/index.html',
    '/offense/power-run.html', 
    '/defense/index.html',
    '/teaching/index.html',
    '/teaching/three-step-drop.html',
    '/teaching/qb-rb-handoff.html',
    '/practice/index.html',
    '/print/index.html'
];

const BASE_URL = 'file:///Users/orther/code/rooks-football';

async function testNavigationSimple() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const results = {
        pageLoads: [],
        sharedComponents: [],
        mobileMenu: [],
        issues: []
    };
    
    console.log('🧪 Starting Quick Navigation Test...\n');
    
    for (const pagePath of PAGES_TO_TEST) {
        const url = BASE_URL + pagePath;
        console.log(`Testing: ${pagePath}`);
        
        try {
            // Navigate to page
            await page.goto(url, { waitUntil: 'networkidle', timeout: 10000 });
            await page.waitForTimeout(3000); // Wait for shared components
            
            // Test 1: Page loads
            const title = await page.title();
            if (title) {
                results.pageLoads.push(`✓ ${pagePath}`);
                console.log(`  ✓ Loaded: "${title}"`);
            } else {
                results.issues.push(`❌ ${pagePath}: No title found`);
            }
            
            // Test 2: Shared components
            const header = await page.$('.header');
            const nav = await page.$('.nav');
            
            if (header && nav) {
                results.sharedComponents.push(`✓ ${pagePath}`);
                console.log(`  ✓ Header & Navigation loaded`);
            } else {
                results.issues.push(`❌ ${pagePath}: Missing header (${!!header}) or nav (${!!nav})`);
                console.log(`  ❌ Missing components - Header: ${!!header}, Nav: ${!!nav}`);
            }
            
            // Test 3: Mobile hamburger menu (simple test)
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(1000);
            
            const hamburger = await page.$('.hamburger');
            if (hamburger) {
                try {
                    await hamburger.click();
                    await page.waitForTimeout(1000);
                    
                    const navMenu = await page.$('.nav ul');
                    if (navMenu) {
                        const isVisible = await navMenu.isVisible();
                        if (isVisible) {
                            results.mobileMenu.push(`✓ ${pagePath}`);
                            console.log(`  ✓ Mobile menu works`);
                        } else {
                            results.issues.push(`❌ ${pagePath}: Mobile menu doesn't show`);
                            console.log(`  ❌ Mobile menu doesn't show`);
                        }
                    } else {
                        results.issues.push(`❌ ${pagePath}: No nav menu found`);
                        console.log(`  ❌ No nav menu found`);
                    }
                } catch (e) {
                    results.issues.push(`❌ ${pagePath}: Mobile menu error - ${e.message}`);
                    console.log(`  ❌ Mobile menu error`);
                }
            } else {
                results.issues.push(`❌ ${pagePath}: No hamburger button found`);
                console.log(`  ❌ No hamburger button`);
            }
            
            // Reset viewport
            await page.setViewportSize({ width: 1200, height: 800 });
            
        } catch (error) {
            results.issues.push(`❌ ${pagePath}: ${error.message}`);
            console.log(`  ❌ Error: ${error.message}`);
        }
        
        console.log('');
    }
    
    await browser.close();
    
    // Print summary
    console.log('='.repeat(60));
    console.log('📊 NAVIGATION TEST SUMMARY');
    console.log('='.repeat(60));
    
    console.log(`\n✅ PAGES LOADING: ${results.pageLoads.length}/${PAGES_TO_TEST.length}`);
    console.log(`✅ SHARED COMPONENTS: ${results.sharedComponents.length}/${PAGES_TO_TEST.length}`);
    console.log(`✅ MOBILE MENU: ${results.mobileMenu.length}/${PAGES_TO_TEST.length}`);
    
    if (results.issues.length > 0) {
        console.log(`\n❌ ISSUES FOUND: ${results.issues.length}`);
        results.issues.forEach(issue => console.log(`  ${issue}`));
    } else {
        console.log(`\n🎉 NO ISSUES FOUND!`);
    }
    
    console.log('='.repeat(60));
    
    return results;
}

// Run the test
testNavigationSimple().catch(console.error);