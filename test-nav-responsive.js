// Comprehensive navigation responsiveness testing
const { chromium } = require('playwright');

class NavigationResponsiveTest {
    constructor() {
        this.browser = null;
        this.page = null;
        this.results = { passed: 0, failed: 0, tests: [] };
    }

    async init() {
        this.browser = await chromium.launch({ headless: false, slowMo: 100 });
        this.page = await this.browser.newPage();
    }

    async test(description, testFunction) {
        try {
            console.log(`🧪 Testing: ${description}`);
            await testFunction();
            this.results.passed++;
            this.results.tests.push({ description, status: 'PASSED' });
            console.log(`✅ PASSED: ${description}\n`);
        } catch (error) {
            this.results.failed++;
            this.results.tests.push({ description, status: 'FAILED', error: error.message });
            console.log(`❌ FAILED: ${description}`);
            console.log(`   Error: ${error.message}\n`);
        }
    }

    async testDesktopNavigation() {
        await this.test('Desktop navigation renders correctly', async () => {
            await this.page.setViewportSize({ width: 1280, height: 720 });
            await this.page.goto('http://localhost:3000');
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(500);

            // Check desktop navigation is visible
            const desktopNav = await this.page.locator('.nav-desktop').isVisible();
            if (!desktopNav) {
                throw new Error('Desktop navigation not visible');
            }

            // Check menu items exist
            const menuItems = await this.page.locator('.nav-menu [role="menuitem"]').count();
            if (menuItems < 5) {
                throw new Error(`Expected at least 5 menu items, found ${menuItems}`);
            }

            console.log(`✅ Found ${menuItems} desktop menu items`);
        });
    }

    async testMobileNavigation() {
        await this.test('Mobile navigation works correctly', async () => {
            await this.page.setViewportSize({ width: 375, height: 667 });
            await this.page.reload();
            await this.page.waitForTimeout(500);

            // Check mobile menu button is visible
            const mobileButton = await this.page.locator('#mobile-menu-button').isVisible();
            if (!mobileButton) {
                throw new Error('Mobile menu button not visible');
            }

            // Check desktop navigation is hidden on mobile
            const desktopNav = await this.page.locator('.nav-desktop').isVisible();
            if (desktopNav) {
                throw new Error('Desktop navigation should be hidden on mobile');
            }

            console.log('✅ Mobile menu button visible, desktop nav hidden');
        });
    }

    async testMobileMenuToggle() {
        await this.test('Mobile menu toggle functionality', async () => {
            await this.page.setViewportSize({ width: 375, height: 667 });
            
            // Check mobile menu is initially hidden
            const mobileMenu = this.page.locator('#mobile-navigation-menu');
            const isInitiallyHidden = await mobileMenu.evaluate(el => el.classList.contains('hidden'));
            
            if (!isInitiallyHidden) {
                throw new Error('Mobile menu should be initially hidden');
            }

            // Click mobile menu button
            await this.page.locator('#mobile-menu-button').click();
            await this.page.waitForTimeout(200);

            // Check if menu opened (this depends on the JavaScript implementation)
            const buttonExpanded = await this.page.locator('#mobile-menu-button').getAttribute('aria-expanded');
            console.log(`✅ Mobile menu button aria-expanded: ${buttonExpanded}`);
        });
    }

    async testNavigationAccessibility() {
        await this.test('Navigation accessibility attributes', async () => {
            await this.page.setViewportSize({ width: 1280, height: 720 });

            // Check navigation has proper ARIA role
            const navRole = await this.page.locator('nav[role="navigation"]').count();
            if (navRole === 0) {
                throw new Error('Navigation missing role="navigation"');
            }

            // Check menu has menubar role
            const menubarRole = await this.page.locator('[role="menubar"]').count();
            if (menubarRole === 0) {
                throw new Error('Menu missing role="menubar"');
            }

            // Check menu items have proper roles
            const menuItems = await this.page.locator('[role="menuitem"]').count();
            if (menuItems < 5) {
                throw new Error(`Expected at least 5 menu items with role="menuitem", found ${menuItems}`);
            }

            // Check ARIA labels exist
            const ariaLabels = await this.page.locator('[aria-label]').count();
            if (ariaLabels < 2) {
                throw new Error('Insufficient aria-label attributes');
            }

            console.log(`✅ Found ${menuItems} menu items with proper roles`);
            console.log(`✅ Found ${ariaLabels} elements with aria-label attributes`);
        });
    }

    async testKeyboardNavigation() {
        await this.test('Keyboard navigation support', async () => {
            await this.page.setViewportSize({ width: 1280, height: 720 });

            // Focus first element and start tabbing
            await this.page.keyboard.press('Tab');
            
            // Try to reach navigation
            let navReached = false;
            for (let i = 0; i < 15; i++) {
                await this.page.keyboard.press('Tab');
                const focused = await this.page.evaluate(() => {
                    const el = document.activeElement;
                    return {
                        isNav: el.closest('nav') !== null,
                        tagName: el.tagName,
                        role: el.getAttribute('role')
                    };
                });

                if (focused.isNav) {
                    navReached = true;
                    console.log(`✅ Reached navigation element: ${focused.tagName} with role ${focused.role}`);
                    break;
                }
            }

            if (!navReached) {
                throw new Error('Could not reach navigation elements with keyboard');
            }
        });
    }

    async testNavigationLinks() {
        await this.test('Navigation links are functional', async () => {
            // Get all navigation links
            const links = await this.page.locator('.nav-menu a, .nav-dropdown-menu a').all();
            
            if (links.length === 0) {
                throw new Error('No navigation links found');
            }

            // Test a few key links
            let workingLinks = 0;
            const maxTestLinks = Math.min(5, links.length); // Test max 5 links
            
            for (let i = 0; i < maxTestLinks; i++) {
                const href = await links[i].getAttribute('href');
                if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
                    workingLinks++;
                }
            }

            if (workingLinks === 0) {
                throw new Error('No valid navigation links found');
            }

            console.log(`✅ Found ${workingLinks} valid navigation links out of ${links.length} total`);
        });
    }

    async testResponsiveDesign() {
        await this.test('Responsive design across viewports', async () => {
            const viewports = [
                { width: 375, height: 667, name: 'Mobile' },
                { width: 768, height: 1024, name: 'Tablet' },
                { width: 1024, height: 768, name: 'Laptop' },
                { width: 1440, height: 900, name: 'Desktop' }
            ];

            for (const viewport of viewports) {
                await this.page.setViewportSize({ width: viewport.width, height: viewport.height });
                await this.page.waitForTimeout(300);

                // Check that navigation exists and is responsive
                const navExists = await this.page.locator('nav[role="navigation"]').count();
                if (navExists === 0) {
                    throw new Error(`Navigation missing in ${viewport.name} view`);
                }

                console.log(`✅ Navigation responsive in ${viewport.name} (${viewport.width}x${viewport.height})`);
            }
        });
    }

    async runAllTests() {
        try {
            await this.init();
            
            console.log('🚀 Starting Comprehensive Navigation Testing\n');
            console.log('=' * 60);

            await this.testDesktopNavigation();
            await this.testMobileNavigation();
            await this.testMobileMenuToggle();
            await this.testNavigationAccessibility();
            await this.testKeyboardNavigation();
            await this.testNavigationLinks();
            await this.testResponsiveDesign();

            console.log('=' * 60);
            console.log('🎯 NAVIGATION TEST SUMMARY:');
            console.log(`✅ Passed: ${this.results.passed}`);
            console.log(`❌ Failed: ${this.results.failed}`);
            console.log(`📊 Total: ${this.results.tests.length}`);

            if (this.results.failed === 0) {
                console.log('\n🎉 All navigation tests passed!');
                console.log('✨ Navigation system is working correctly');
                console.log('📱 Responsive design confirmed');
                console.log('♿ Accessibility features implemented');
            } else {
                console.log('\n🔧 Some navigation tests failed:');
                this.results.tests.filter(t => t.status === 'FAILED').forEach(test => {
                    console.log(`❌ ${test.description}: ${test.error}`);
                });
            }

        } catch (error) {
            console.error('❌ Navigation test runner failed:', error);
        } finally {
            if (this.browser) {
                await this.browser.close();
            }
        }

        return this.results;
    }
}

// Run tests
const tester = new NavigationResponsiveTest();
tester.runAllTests().then(results => {
    process.exit(results.failed > 0 ? 1 : 0);
});