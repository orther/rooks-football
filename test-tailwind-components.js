const { chromium } = require('playwright');

async function testTailwindComponents() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const url = 'file:///Users/orther/code/rooks-football/test-tailwind.html';
    
    console.log('🧪 Testing Tailwind Design System Components...\n');
    
    try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 8000 });
        await page.waitForTimeout(1000);
        
        console.log('✅ Page loaded successfully');
        
        // Test header component
        console.log('\n🎯 Testing Header Component:');
        const header = await page.$('header.header');
        const headerVisible = header !== null;
        console.log(`✓ Header component exists: ${headerVisible}`);
        
        if (headerVisible) {
            const headerBg = await page.evaluate(() => {
                const header = document.querySelector('header.header');
                return window.getComputedStyle(header).backgroundColor;
            });
            console.log(`✓ Header background color: ${headerBg}`);
        }
        
        // Test alert components
        console.log('\n🚨 Testing Alert Components:');
        const alerts = ['success', 'warning', 'danger', 'info'];
        for (const alertType of alerts) {
            const alert = await page.$(`.alert-${alertType}`);
            const exists = alert !== null;
            console.log(`✓ Alert ${alertType}: ${exists ? 'Present' : 'Missing'}`);
            
            if (exists) {
                const borderColor = await page.evaluate((type) => {
                    const alert = document.querySelector(`.alert-${type}`);
                    return window.getComputedStyle(alert).borderLeftColor;
                }, alertType);
                console.log(`  Border color: ${borderColor}`);
            }
        }
        
        // Test button components
        console.log('\n🔲 Testing Button Components:');
        const buttons = ['primary', 'offense', 'defense', 'teaching', 'print'];
        for (const buttonType of buttons) {
            const button = await page.$(`.btn-${buttonType}`);
            const exists = button !== null;
            console.log(`✓ Button ${buttonType}: ${exists ? 'Present' : 'Missing'}`);
            
            if (exists) {
                const bgColor = await page.evaluate((type) => {
                    const btn = document.querySelector(`.btn-${type}`);
                    return window.getComputedStyle(btn).backgroundColor;
                }, buttonType);
                console.log(`  Background color: ${bgColor}`);
            }
        }
        
        // Test card components
        console.log('\n🃏 Testing Card Components:');
        const cards = ['offense', 'defense', 'teaching', 'print'];
        for (const cardType of cards) {
            const card = await page.$(`.card-${cardType}`);
            const exists = card !== null;
            console.log(`✓ Card ${cardType}: ${exists ? 'Present' : 'Missing'}`);
            
            if (exists) {
                const borderColor = await page.evaluate((type) => {
                    const card = document.querySelector(`.card-${type}`);
                    return window.getComputedStyle(card).borderLeftColor;
                }, cardType);
                console.log(`  Border color: ${borderColor}`);
            }
        }
        
        // Test coaching points component
        console.log('\n📋 Testing Coaching Points Component:');
        const coachingPoints = await page.$('.coaching-points');
        const coachingPointsExists = coachingPoints !== null;
        console.log(`✓ Coaching points component: ${coachingPointsExists ? 'Present' : 'Missing'}`);
        
        if (coachingPointsExists) {
            const listItems = await page.$$('.coaching-points li');
            console.log(`✓ Coaching points list items: ${listItems.length}`);
        }
        
        // Test responsive grid
        console.log('\n📱 Testing Responsive Behavior:');
        
        // Desktop view
        await page.setViewportSize({ width: 1200, height: 800 });
        await page.waitForTimeout(500);
        
        const desktopGridCols = await page.evaluate(() => {
            const grid = document.querySelector('.cards-grid');
            return window.getComputedStyle(grid).gridTemplateColumns;
        });
        console.log(`✓ Desktop grid columns: ${desktopGridCols}`);
        
        // Mobile view
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        
        const mobileGridCols = await page.evaluate(() => {
            const grid = document.querySelector('.cards-grid');
            return window.getComputedStyle(grid).gridTemplateColumns;
        });
        console.log(`✓ Mobile grid columns: ${mobileGridCols}`);
        
        // Test typography
        console.log('\n🔤 Testing Typography:');
        const headings = ['h1', 'h2', 'h3', 'h4'];
        for (const heading of headings) {
            const element = await page.$(heading);
            if (element) {
                const fontSize = await page.evaluate((tag) => {
                    const el = document.querySelector(tag);
                    return window.getComputedStyle(el).fontSize;
                }, heading);
                console.log(`✓ ${heading.toUpperCase()} font size: ${fontSize}`);
            }
        }
        
        // Test colors
        console.log('\n🎨 Testing Color System:');
        const colorTests = [
            { selector: 'body', property: 'backgroundColor', name: 'Body background' },
            { selector: '.header', property: 'backgroundColor', name: 'Header background' },
            { selector: '.footer', property: 'backgroundColor', name: 'Footer background' }
        ];
        
        for (const test of colorTests) {
            const color = await page.evaluate((testObj) => {
                const el = document.querySelector(testObj.selector);
                return el ? window.getComputedStyle(el)[testObj.property] : 'not found';
            }, test);
            console.log(`✓ ${test.name}: ${color}`);
        }
        
        console.log('\n🎉 Tailwind design system test completed successfully!');
        
    } catch (error) {
        console.log(`❌ Error: ${error.message}`);
        console.log(error.stack);
    }
    
    await browser.close();
}

testTailwindComponents().catch(console.error);