// Debug desktop navigation visibility
const { chromium } = require('playwright');

async function debugDesktopNav() {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();
    
    try {
        // Test desktop viewport
        await page.setViewportSize({ width: 1280, height: 720 });
        await page.goto('http://localhost:3000');
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1000);

        // Check if nav-desktop element exists
        const navDesktopExists = await page.locator('.nav-desktop').count();
        console.log(`🔍 nav-desktop elements found: ${navDesktopExists}`);

        if (navDesktopExists > 0) {
            // Check computed styles
            const styles = await page.locator('.nav-desktop').evaluate(el => {
                const computed = window.getComputedStyle(el);
                return {
                    display: computed.display,
                    visibility: computed.visibility,
                    opacity: computed.opacity,
                    transform: computed.transform,
                    classes: el.className
                };
            });
            
            console.log('🎨 Desktop nav computed styles:', styles);

            // Check if it's actually visible
            const isVisible = await page.locator('.nav-desktop').isVisible();
            console.log(`👀 Desktop nav isVisible(): ${isVisible}`);

            // Check if menu items exist within it
            const menuItems = await page.locator('.nav-desktop .nav-menu [role="menuitem"]').count();
            console.log(`📋 Menu items in desktop nav: ${menuItems}`);

            // Check viewport
            const viewport = await page.viewportSize();
            console.log(`📱 Current viewport: ${viewport.width}x${viewport.height}`);
        }

        // Test mobile viewport for comparison
        console.log('\n📱 Testing mobile viewport...');
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);

        const mobileStyles = await page.locator('.nav-desktop').evaluate(el => {
            const computed = window.getComputedStyle(el);
            return {
                display: computed.display,
                visibility: computed.visibility,
                classes: el.className
            };
        });
        
        console.log('🎨 Mobile nav desktop styles:', mobileStyles);

        await page.screenshot({ path: 'debug-desktop-nav.png', fullPage: true });
        console.log('📸 Screenshot saved');

    } catch (error) {
        console.error('❌ Debug error:', error.message);
    } finally {
        await browser.close();
    }
}

debugDesktopNav();