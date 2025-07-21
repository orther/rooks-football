const { chromium } = require('playwright');

// Main site pages to test (excluding duplicates in website/ and generated files)
const PAGES_TO_TEST = [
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

async function testNavigation() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const results = {
        passed: [],
        failed: [],
        navigationIssues: [],
        mobileMenuIssues: []
    };
    
    console.log('🧪 Starting Navigation Testing...\n');
    
    for (const pagePath of PAGES_TO_TEST) {
        const url = BASE_URL + pagePath;
        console.log(`Testing: ${pagePath}`);
        
        try {
            // Navigate to page
            await page.goto(url, { waitUntil: 'networkidle' });
            await page.waitForTimeout(2000); // Wait for shared components to load
            
            // Test 1: Check if page loads without errors
            const title = await page.title();
            console.log(`  ✓ Page loaded: "${title}"`);
            
            // Test 2: Check if shared header loaded
            const header = await page.$('[data-include="header"], .header');
            if (!header) {
                results.failed.push(`${pagePath}: Header not found`);
                console.log(`  ❌ Header not loaded`);
            } else {
                console.log(`  ✓ Header loaded`);
            }
            
            // Test 3: Check if shared navigation loaded
            const nav = await page.$('[data-include="navigation"], .nav');
            if (!nav) {
                results.failed.push(`${pagePath}: Navigation not found`);
                console.log(`  ❌ Navigation not loaded`);
            } else {
                console.log(`  ✓ Navigation loaded`);
            }
            
            // Test 4: Test mobile hamburger menu (if exists)
            await page.setViewportSize({ width: 375, height: 667 });
            await page.waitForTimeout(1000);
            
            const hamburger = await page.$('.hamburger');
            if (hamburger) {
                // Test hamburger click
                await hamburger.click();
                await page.waitForTimeout(500);
                
                // Check if nav menu is visible
                const navMenu = await page.$('.nav ul');
                if (navMenu) {
                    const isVisible = await navMenu.isVisible();
                    if (isVisible) {
                        console.log(`  ✓ Mobile menu opens`);
                        
                        // Test closing the menu
                        const overlay = await page.$('.nav-overlay');
                        if (overlay) {
                            await overlay.click();
                            await page.waitForTimeout(500);
                            
                            const stillVisible = await navMenu.isVisible();
                            if (!stillVisible) {
                                console.log(`  ✓ Mobile menu closes`);
                            } else {
                                results.mobileMenuIssues.push(`${pagePath}: Menu doesn't close`);
                                console.log(`  ❌ Mobile menu doesn't close`);
                            }
                        } else {
                            console.log(`  ⚠️  No overlay found to close menu`);
                        }
                    } else {
                        results.mobileMenuIssues.push(`${pagePath}: Menu doesn't open`);
                        console.log(`  ❌ Mobile menu doesn't open`);
                    }
                } else {
                    console.log(`  ⚠️  Nav menu not found for mobile test`);
                }
            } else {
                console.log(`  ⚠️  No hamburger menu found`);
            }
            
            // Test 5: Test navigation links (sample a few key ones)
            await page.setViewportSize({ width: 1200, height: 800 }); // Back to desktop
            await page.waitForTimeout(500);
            
            const navLinks = await page.$$('nav a, .nav a');
            let workingLinks = 0;
            let brokenLinks = 0;
            
            for (let i = 0; i < Math.min(navLinks.length, 5); i++) {
                const link = navLinks[i];
                const href = await link.getAttribute('href');
                const text = await link.textContent();
                
                if (href && !href.startsWith('#') && !href.startsWith('mailto:')) {
                    // Test if link points to existing file
                    let linkUrl;
                    if (href.startsWith('http')) {
                        linkUrl = href;
                    } else {
                        // Resolve relative URL
                        const currentDir = pagePath.substring(0, pagePath.lastIndexOf('/'));
                        if (href.startsWith('../')) {
                            const upLevels = (href.match(/\.\.\//g) || []).length;
                            let resolvedPath = currentDir;
                            for (let j = 0; j < upLevels; j++) {
                                resolvedPath = resolvedPath.substring(0, resolvedPath.lastIndexOf('/'));
                            }
                            linkUrl = BASE_URL + resolvedPath + href.replace(/\.\.\//g, '');
                        } else if (href.startsWith('./')) {
                            linkUrl = BASE_URL + currentDir + href.substring(1);
                        } else if (href.startsWith('/')) {
                            linkUrl = BASE_URL + href;
                        } else {
                            linkUrl = BASE_URL + currentDir + '/' + href;
                        }
                    }
                    
                    try {
                        // Quick check if link target exists
                        const linkResponse = await page.goto(linkUrl, { waitUntil: 'domcontentloaded', timeout: 5000 });
                        if (linkResponse.ok()) {
                            workingLinks++;
                        } else {
                            brokenLinks++;
                            results.navigationIssues.push(`${pagePath}: Broken link "${text}" -> ${href}`);
                        }
                    } catch (e) {
                        brokenLinks++;
                        results.navigationIssues.push(`${pagePath}: Failed to load "${text}" -> ${href}`);
                    }
                    
                    // Go back to original page
                    await page.goto(url, { waitUntil: 'domcontentloaded' });
                    await page.waitForTimeout(1000);
                }
            }
            
            console.log(`  ✓ Tested ${workingLinks + brokenLinks} navigation links`);
            if (brokenLinks > 0) {
                console.log(`  ❌ ${brokenLinks} broken links found`);
            }
            
            results.passed.push(pagePath);
            console.log(`  ✅ Page testing complete\n`);
            
        } catch (error) {
            results.failed.push(`${pagePath}: ${error.message}`);
            console.log(`  ❌ Page testing failed: ${error.message}\n`);
        }
    }
    
    await browser.close();
    
    // Print summary report
    console.log('\n' + '='.repeat(60));
    console.log('📊 NAVIGATION TEST RESULTS');
    console.log('='.repeat(60));
    
    console.log(`\n✅ PASSED: ${results.passed.length} pages`);
    results.passed.forEach(page => console.log(`  - ${page}`));
    
    if (results.failed.length > 0) {
        console.log(`\n❌ FAILED: ${results.failed.length} pages`);
        results.failed.forEach(issue => console.log(`  - ${issue}`));
    }
    
    if (results.navigationIssues.length > 0) {
        console.log(`\n🔗 NAVIGATION ISSUES: ${results.navigationIssues.length}`);
        results.navigationIssues.forEach(issue => console.log(`  - ${issue}`));
    }
    
    if (results.mobileMenuIssues.length > 0) {
        console.log(`\n📱 MOBILE MENU ISSUES: ${results.mobileMenuIssues.length}`);
        results.mobileMenuIssues.forEach(issue => console.log(`  - ${issue}`));
    }
    
    const totalIssues = results.failed.length + results.navigationIssues.length + results.mobileMenuIssues.length;
    
    console.log('\n' + '='.repeat(60));
    if (totalIssues === 0) {
        console.log('🎉 ALL TESTS PASSED! Navigation is working correctly across all pages.');
    } else {
        console.log(`⚠️  Found ${totalIssues} issues that need attention.`);
    }
    console.log('='.repeat(60));
    
    return results;
}

// Run the test
testNavigation().catch(console.error);