/**
 * Test script for the football diagram generator
 * Validates the generator functionality and output quality
 */

const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

// Test configuration
const TEST_CONFIG = {
    htmlFile: './football-diagram-generator.html',
    timeout: 15000,
    viewport: { width: 1200, height: 800 }
};

// Test play for validation
const TEST_PLAY = {
    title: "Test Quick Pass",
    formation: "Shotgun",
    type: "pass",
    definition: {
        offense: {
            QB: { position: [200, 200], number: 7, label: "QB" },
            WR: { position: [290, 170], number: 8, label: "WR", route: "slant" },
            RB: { position: [180, 200], number: 22, label: "RB" }
        },
        defense: {
            DE: { position: [150, 122], number: 91, label: "DE" },
            LB: { position: [200, 90], number: 50, label: "LB" },
            CB: { position: [290, 70], number: 23, label: "CB" }
        },
        actions: [
            { type: "route", from: "WR", path: "slant", yards: 5 },
            { type: "pass", from: "QB", to: "WR", style: "quick" },
            { type: "block", from: "RB", to: "DE" }
        ]
    }
};

/**
 * Run all tests
 */
async function runTests() {
    console.log('🏈 Testing Football Diagram Generator');
    console.log('====================================');
    
    const browser = await chromium.launch({ 
        headless: false,
        slowMo: 50
    });
    
    const context = await browser.newContext({
        viewport: TEST_CONFIG.viewport
    });
    
    const page = await context.newPage();
    
    try {
        // Test 1: Page Loading
        console.log('📄 Test 1: Page Loading...');
        await testPageLoading(page);
        console.log('✓ Page loads successfully');
        
        // Test 2: Form Functionality
        console.log('📝 Test 2: Form Functionality...');
        await testFormFunctionality(page);
        console.log('✓ Form functionality works');
        
        // Test 3: Diagram Generation
        console.log('🎨 Test 3: Diagram Generation...');
        await testDiagramGeneration(page);
        console.log('✓ Diagram generation works');
        
        // Test 4: SVG Quality
        console.log('📊 Test 4: SVG Quality...');
        await testSVGQuality(page);
        console.log('✓ SVG quality is good');
        
        // Test 5: Example Loading
        console.log('📚 Test 5: Example Loading...');
        await testExampleLoading(page);
        console.log('✓ Example loading works');
        
        // Test 6: Download Functionality
        console.log('💾 Test 6: Download Functionality...');
        await testDownloadFunctionality(page);
        console.log('✓ Download functionality works');
        
        // Test 7: Error Handling
        console.log('❌ Test 7: Error Handling...');
        await testErrorHandling(page);
        console.log('✓ Error handling works');
        
        console.log('====================================');
        console.log('🎉 All tests passed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
}

/**
 * Test page loading
 */
async function testPageLoading(page) {
    const htmlPath = path.resolve(TEST_CONFIG.htmlFile);
    await page.goto(`file://${htmlPath}`);
    
    // Wait for key elements to load
    await page.waitForSelector('#playTitle', { timeout: TEST_CONFIG.timeout });
    await page.waitForSelector('#formation', { timeout: TEST_CONFIG.timeout });
    await page.waitForSelector('#playDefinition', { timeout: TEST_CONFIG.timeout });
    await page.waitForSelector('#previewContainer', { timeout: TEST_CONFIG.timeout });
    
    // Check page title
    const title = await page.title();
    if (!title.includes('Football Diagram Generator')) {
        throw new Error('Page title is incorrect');
    }
    
    // Check if JavaScript loaded
    const generateFunction = await page.evaluate(() => {
        return typeof window.generateFootballDiagram === 'function';
    });
    
    if (!generateFunction) {
        throw new Error('JavaScript extension not loaded');
    }
}

/**
 * Test form functionality
 */
async function testFormFunctionality(page) {
    // Test form inputs
    await page.fill('#playTitle', TEST_PLAY.title);
    await page.selectOption('#formation', TEST_PLAY.formation);
    await page.selectOption('#playType', TEST_PLAY.type);
    await page.fill('#playDefinition', JSON.stringify(TEST_PLAY.definition, null, 2));
    
    // Verify values were set
    const title = await page.inputValue('#playTitle');
    const formation = await page.inputValue('#formation');
    const playType = await page.inputValue('#playType');
    const definition = await page.inputValue('#playDefinition');
    
    if (title !== TEST_PLAY.title) {
        throw new Error('Title input not working');
    }
    
    if (formation !== TEST_PLAY.formation) {
        throw new Error('Formation select not working');
    }
    
    if (playType !== TEST_PLAY.type) {
        throw new Error('Play type select not working');
    }
    
    if (!definition.includes('QB')) {
        throw new Error('Definition textarea not working');
    }
}

/**
 * Test diagram generation
 */
async function testDiagramGeneration(page) {
    // Click generate button
    await page.click('button:has-text("Generate Diagram")');
    
    // Wait for diagram to be generated
    await page.waitForSelector('.preview-container.has-content', { timeout: TEST_CONFIG.timeout });
    
    // Wait for SVG to be rendered
    await page.waitForSelector('#previewContainer svg', { timeout: TEST_CONFIG.timeout });
    
    // Check if SVG was generated
    const svgExists = await page.locator('#previewContainer svg').count() > 0;
    if (!svgExists) {
        throw new Error('SVG not generated');
    }
    
    // Check for success status
    const successStatus = await page.locator('.status.success').count() > 0;
    if (!successStatus) {
        throw new Error('Generation did not show success status');
    }
}

/**
 * Test SVG quality
 */
async function testSVGQuality(page) {
    // Get SVG content
    const svgContent = await page.evaluate(() => {
        const svg = document.querySelector('#previewContainer svg');
        return svg ? svg.outerHTML : null;
    });
    
    if (!svgContent) {
        throw new Error('SVG content not found');
    }
    
    // Check SVG has proper dimensions
    if (!svgContent.includes('width="1600"') || !svgContent.includes('height="1200"')) {
        throw new Error('SVG dimensions are incorrect');
    }
    
    // Check for essential elements
    const requiredElements = [
        'defs',          // Definitions for gradients and filters
        'rect',          // Field background
        'circle',        // Offense players
        'text',          // Labels and title
        'line',          // Field markings
        'path',          // Routes and actions
        'linearGradient', // Professional gradients
        'filter'         // Drop shadows
    ];
    
    for (const element of requiredElements) {
        if (!svgContent.includes(`<${element}`)) {
            throw new Error(`SVG missing required element: ${element}`);
        }
    }
    
    // Check for design system colors (only those used in basic plays)
    const designSystemColors = [
        '#fbbf24',  // Primary gold (line of scrimmage, arrows)
        '#dc2626',  // Defense red (defensive players)
        '#4a7c59'   // Field green (field background)
    ];
    
    for (const color of designSystemColors) {
        if (!svgContent.includes(color)) {
            throw new Error(`SVG missing design system color: ${color}`);
        }
    }
    
    // Check SVG size (should be reasonable)
    if (svgContent.length < 5000) {
        throw new Error('SVG content seems too small');
    }
    
    if (svgContent.length > 100000) {
        throw new Error('SVG content seems too large');
    }
}

/**
 * Test example loading
 */
async function testExampleLoading(page) {
    // Test loading quick pass example
    await page.click('.example-item[onclick*="quickPass"]');
    
    // Wait for form to be populated
    await page.waitForTimeout(500);
    
    // Check if form was populated
    const title = await page.inputValue('#playTitle');
    if (!title.includes('Quick Pass')) {
        throw new Error('Example not loaded properly');
    }
    
    // Check if definition was loaded
    const definition = await page.inputValue('#playDefinition');
    if (!definition.includes('QB') || !definition.includes('WR')) {
        throw new Error('Example definition not loaded');
    }
    
    // Test generating from example
    await page.click('button:has-text("Generate Diagram")');
    await page.waitForSelector('.preview-container.has-content', { timeout: TEST_CONFIG.timeout });
}

/**
 * Test download functionality
 */
async function testDownloadFunctionality(page) {
    // Test that download button is enabled after generation
    const downloadButton = page.locator('button:has-text("Download SVG")');
    const isDownloadEnabled = await downloadButton.isEnabled();
    if (!isDownloadEnabled) {
        throw new Error('Download button is not enabled');
    }
    
    // Test copy functionality
    const copyButton = page.locator('button:has-text("Copy SVG")');
    const isCopyEnabled = await copyButton.isEnabled();
    if (!isCopyEnabled) {
        throw new Error('Copy button is not enabled');
    }
    
    // Test copy to clipboard (can't actually test clipboard, but can test no errors)
    await copyButton.click();
    await page.waitForSelector('.status.success', { timeout: 2000 });
}

/**
 * Test error handling
 */
async function testErrorHandling(page) {
    // Test empty title
    await page.fill('#playTitle', '');
    await page.fill('#playDefinition', '');
    await page.click('button:has-text("Generate Diagram")');
    
    // Should show error
    await page.waitForSelector('.status.error', { timeout: 2000 });
    
    // Test invalid JSON
    await page.fill('#playTitle', 'Test');
    await page.fill('#playDefinition', '{ invalid json }');
    await page.click('button:has-text("Generate Diagram")');
    
    // Should show JSON error
    await page.waitForSelector('.status.error', { timeout: 2000 });
    
    // Test downloading without generation
    await page.reload();
    await page.waitForSelector('#playTitle', { timeout: TEST_CONFIG.timeout });
    
    const downloadButton = page.locator('button:has-text("Download SVG")');
    await downloadButton.click();
    
    // Should show error
    await page.waitForSelector('.status.error', { timeout: 2000 });
}


// Run tests if called directly
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { runTests };