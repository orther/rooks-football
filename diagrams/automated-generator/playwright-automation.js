/**
 * Playwright automation script for batch football diagram generation
 * This script automates the creation of multiple football diagrams
 */

const { chromium } = require('playwright');
const fs = require('fs').promises;
const path = require('path');

// Configuration
const CONFIG = {
    outputDir: './generated-diagrams',
    htmlFile: './football-diagram-generator.html',
    timeout: 10000,
    viewport: { width: 1200, height: 800 }
};

// Sample play definitions for batch generation
const SAMPLE_PLAYS = [
    {
        title: "Quick Slant Pass",
        formation: "I-Formation",
        type: "pass",
        definition: {
            offense: {
                QB: { position: [200, 200], number: 7, label: "QB" },
                WR: { position: [290, 170], number: 8, label: "WR", route: "slant" },
                TE: { position: [110, 170], number: 1, label: "TE" },
                LT: { position: [140, 170], number: 2, label: "LT" },
                LG: { position: [170, 170], number: 3, label: "LG" },
                C: { position: [200, 170], number: 4, label: "C" },
                RG: { position: [230, 170], number: 5, label: "RG" },
                RT: { position: [260, 170], number: 6, label: "RT" }
            },
            defense: {
                DE1: { position: [150, 122], number: 91, label: "DE" },
                DT1: { position: [180, 122], number: 99, label: "DT" },
                DT2: { position: [220, 122], number: 95, label: "DT" },
                DE2: { position: [250, 122], number: 92, label: "DE" },
                LB1: { position: [120, 90], number: 54, label: "LB" },
                LB2: { position: [200, 90], number: 50, label: "LB" },
                LB3: { position: [280, 90], number: 52, label: "LB" },
                CB1: { position: [110, 70], number: 21, label: "CB" },
                CB2: { position: [290, 70], number: 23, label: "CB" },
                S: { position: [200, 50], number: 26, label: "S" }
            },
            actions: [
                { type: "route", from: "WR", path: "slant", yards: 5 },
                { type: "pass", from: "QB", to: "WR", style: "quick" },
                { type: "block", from: "LT", to: "DE1" },
                { type: "block", from: "LG", to: "DT1" },
                { type: "block", from: "C", to: "LB2" },
                { type: "block", from: "RG", to: "DT2" },
                { type: "block", from: "RT", to: "DE2" }
            ]
        }
    },
    {
        title: "Inside Run Play",
        formation: "Singleback",
        type: "run",
        definition: {
            offense: {
                QB: { position: [200, 200], number: 7, label: "QB" },
                RB: { position: [200, 230], number: 22, label: "RB" },
                FB: { position: [200, 180], number: 44, label: "FB" },
                LT: { position: [140, 170], number: 2, label: "LT" },
                LG: { position: [170, 170], number: 3, label: "LG" },
                C: { position: [200, 170], number: 4, label: "C" },
                RG: { position: [230, 170], number: 5, label: "RG" },
                RT: { position: [260, 170], number: 6, label: "RT" }
            },
            defense: {
                DE1: { position: [150, 122], number: 91, label: "DE" },
                DT1: { position: [180, 122], number: 99, label: "DT" },
                DT2: { position: [220, 122], number: 95, label: "DT" },
                DE2: { position: [250, 122], number: 92, label: "DE" },
                LB1: { position: [120, 90], number: 54, label: "LB" },
                LB2: { position: [200, 90], number: 50, label: "LB" },
                LB3: { position: [280, 90], number: 52, label: "LB" }
            },
            actions: [
                { type: "handoff", from: "QB", to: "RB" },
                { type: "run", from: "RB", direction: "inside", yards: 4 },
                { type: "block", from: "LT", to: "DE1" },
                { type: "block", from: "LG", to: "DT1" },
                { type: "block", from: "C", to: "LB2" },
                { type: "block", from: "RG", to: "DT2" },
                { type: "block", from: "RT", to: "DE2" }
            ]
        }
    },
    {
        title: "Four Verticals",
        formation: "Spread",
        type: "pass",
        definition: {
            offense: {
                QB: { position: [200, 200], number: 7, label: "QB" },
                WR1: { position: [80, 170], number: 11, label: "WR", route: "vertical" },
                WR2: { position: [320, 170], number: 81, label: "WR", route: "vertical" },
                WR3: { position: [160, 170], number: 19, label: "WR", route: "vertical" },
                WR4: { position: [240, 170], number: 15, label: "WR", route: "vertical" },
                RB: { position: [180, 200], number: 22, label: "RB", route: "checkdown" }
            },
            defense: {
                DE1: { position: [150, 122], number: 91, label: "DE" },
                DE2: { position: [250, 122], number: 92, label: "DE" },
                LB1: { position: [120, 90], number: 54, label: "LB" },
                LB2: { position: [200, 90], number: 50, label: "LB" },
                LB3: { position: [280, 90], number: 52, label: "LB" },
                CB1: { position: [80, 70], number: 21, label: "CB" },
                CB2: { position: [320, 70], number: 23, label: "CB" },
                S1: { position: [150, 50], number: 26, label: "S" },
                S2: { position: [250, 50], number: 27, label: "S" }
            },
            actions: [
                { type: "route", from: "WR1", path: "vertical", yards: 20 },
                { type: "route", from: "WR2", path: "vertical", yards: 20 },
                { type: "route", from: "WR3", path: "vertical", yards: 20 },
                { type: "route", from: "WR4", path: "vertical", yards: 20 },
                { type: "route", from: "RB", path: "checkdown", yards: 5 },
                { type: "pass", from: "QB", to: "WR2", style: "deep" }
            ]
        }
    },
    {
        title: "Screen Pass",
        formation: "Shotgun",
        type: "pass",
        definition: {
            offense: {
                QB: { position: [200, 200], number: 7, label: "QB" },
                RB: { position: [160, 200], number: 22, label: "RB" },
                WR1: { position: [80, 170], number: 11, label: "WR" },
                WR2: { position: [320, 170], number: 81, label: "WR" },
                LT: { position: [140, 170], number: 2, label: "LT" },
                LG: { position: [170, 170], number: 3, label: "LG" },
                C: { position: [200, 170], number: 4, label: "C" },
                RG: { position: [230, 170], number: 5, label: "RG" },
                RT: { position: [260, 170], number: 6, label: "RT" }
            },
            defense: {
                DE1: { position: [150, 122], number: 91, label: "DE" },
                DT1: { position: [180, 122], number: 99, label: "DT" },
                DT2: { position: [220, 122], number: 95, label: "DT" },
                DE2: { position: [250, 122], number: 92, label: "DE" },
                LB1: { position: [120, 90], number: 54, label: "LB" },
                LB2: { position: [200, 90], number: 50, label: "LB" },
                LB3: { position: [280, 90], number: 52, label: "LB" }
            },
            actions: [
                { type: "pass", from: "QB", to: "RB", style: "screen" },
                { type: "run", from: "RB", direction: "outside", yards: 8 }
            ]
        }
    },
    {
        title: "Power Run",
        formation: "I-Formation",
        type: "run",
        definition: {
            offense: {
                QB: { position: [200, 200], number: 7, label: "QB" },
                RB: { position: [200, 230], number: 22, label: "RB" },
                FB: { position: [200, 180], number: 44, label: "FB" },
                TE: { position: [110, 170], number: 1, label: "TE" },
                LT: { position: [140, 170], number: 2, label: "LT" },
                LG: { position: [170, 170], number: 3, label: "LG" },
                C: { position: [200, 170], number: 4, label: "C" },
                RG: { position: [230, 170], number: 5, label: "RG" },
                RT: { position: [260, 170], number: 6, label: "RT" }
            },
            defense: {
                DE1: { position: [150, 122], number: 91, label: "DE" },
                DT1: { position: [180, 122], number: 99, label: "DT" },
                DT2: { position: [220, 122], number: 95, label: "DT" },
                DE2: { position: [250, 122], number: 92, label: "DE" },
                LB1: { position: [120, 90], number: 54, label: "LB" },
                LB2: { position: [200, 90], number: 50, label: "LB" },
                LB3: { position: [280, 90], number: 52, label: "LB" }
            },
            actions: [
                { type: "handoff", from: "QB", to: "RB" },
                { type: "run", from: "RB", direction: "power", yards: 6 },
                { type: "block", from: "LT", to: "DE1" },
                { type: "block", from: "LG", to: "DT1" },
                { type: "block", from: "C", to: "LB2" },
                { type: "block", from: "RG", to: "DT2" },
                { type: "block", from: "RT", to: "DE2" },
                { type: "lead", from: "FB", to: "LB3" }
            ]
        }
    }
];

/**
 * Create output directory if it doesn't exist
 */
async function ensureOutputDir() {
    try {
        await fs.access(CONFIG.outputDir);
    } catch {
        await fs.mkdir(CONFIG.outputDir, { recursive: true });
        console.log(`Created output directory: ${CONFIG.outputDir}`);
    }
}

/**
 * Generate a single football diagram
 */
async function generateSingleDiagram(page, playData) {
    try {
        console.log(`Generating diagram for: ${playData.title}`);
        
        // Fill in the form fields
        await page.fill('#playTitle', playData.title);
        await page.selectOption('#formation', playData.formation);
        await page.selectOption('#playType', playData.type);
        await page.fill('#playDefinition', JSON.stringify(playData.definition, null, 2));
        
        // Generate the diagram
        await page.click('button:has-text("Generate Diagram")');
        
        // Wait for the diagram to be generated
        await page.waitForSelector('.preview-container.has-content', { timeout: CONFIG.timeout });
        
        // Wait a bit more for the SVG to be fully rendered
        await page.waitForTimeout(1000);
        
        // Get the generated SVG content
        const svgContent = await page.evaluate(() => {
            const previewContainer = document.querySelector('#previewContainer');
            const svgElement = previewContainer.querySelector('svg');
            return svgElement ? svgElement.outerHTML : null;
        });
        
        if (!svgContent) {
            throw new Error('Failed to generate SVG content');
        }
        
        // Save the SVG file
        const filename = playData.title.toLowerCase().replace(/[^a-z0-9]/g, '-') + '.svg';
        const filepath = path.join(CONFIG.outputDir, filename);
        await fs.writeFile(filepath, svgContent);
        
        console.log(`✓ Generated: ${filename}`);
        
        // Also save as PNG if needed
        await generatePNG(page, filepath.replace('.svg', '.png'));
        
        return { success: true, filename, filepath };
        
    } catch (error) {
        console.error(`✗ Failed to generate diagram for ${playData.title}:`, error.message);
        return { success: false, error: error.message, title: playData.title };
    }
}

/**
 * Generate PNG version of the diagram
 */
async function generatePNG(page, outputPath) {
    try {
        // Screenshot the preview container
        const previewContainer = await page.locator('#previewContainer');
        await previewContainer.screenshot({ path: outputPath, type: 'png' });
        console.log(`✓ Generated PNG: ${path.basename(outputPath)}`);
    } catch (error) {
        console.error(`✗ Failed to generate PNG: ${error.message}`);
    }
}

/**
 * Generate all diagrams in batch
 */
async function generateAllDiagrams() {
    console.log('🏈 Starting Football Diagram Generation');
    console.log('=====================================');
    
    // Ensure output directory exists
    await ensureOutputDir();
    
    // Launch browser
    const browser = await chromium.launch({
        headless: false, // Set to true for headless mode
        slowMo: 100 // Slow down for debugging
    });
    
    const context = await browser.newContext({
        viewport: CONFIG.viewport
    });
    
    const page = await context.newPage();
    
    try {
        // Navigate to the generator page
        const htmlPath = path.resolve(CONFIG.htmlFile);
        await page.goto(`file://${htmlPath}`);
        
        // Wait for the page to load
        await page.waitForSelector('#playTitle', { timeout: CONFIG.timeout });
        
        const results = {
            successful: [],
            failed: []
        };
        
        // Generate each diagram
        for (const playData of SAMPLE_PLAYS) {
            const result = await generateSingleDiagram(page, playData);
            
            if (result.success) {
                results.successful.push(result);
            } else {
                results.failed.push(result);
            }
            
            // Small delay between generations
            await page.waitForTimeout(500);
        }
        
        // Generate summary report
        await generateSummaryReport(results);
        
        console.log('=====================================');
        console.log('📊 Generation Summary:');
        console.log(`✓ Successful: ${results.successful.length}`);
        console.log(`✗ Failed: ${results.failed.length}`);
        console.log(`📁 Output directory: ${CONFIG.outputDir}`);
        
        if (results.failed.length > 0) {
            console.log('\n❌ Failed diagrams:');
            results.failed.forEach(failure => {
                console.log(`  - ${failure.title}: ${failure.error}`);
            });
        }
        
    } catch (error) {
        console.error('Fatal error during diagram generation:', error);
    } finally {
        await browser.close();
    }
}

/**
 * Generate a summary report
 */
async function generateSummaryReport(results) {
    const report = {
        timestamp: new Date().toISOString(),
        total: results.successful.length + results.failed.length,
        successful: results.successful.length,
        failed: results.failed.length,
        generatedFiles: results.successful.map(r => r.filename),
        failures: results.failed.map(f => ({ title: f.title, error: f.error }))
    };
    
    const reportPath = path.join(CONFIG.outputDir, 'generation-report.json');
    await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
    
    console.log(`📄 Generated report: ${reportPath}`);
}

/**
 * Generate a single diagram from command line arguments
 */
async function generateCustomDiagram(playDefinitionPath) {
    try {
        const playData = JSON.parse(await fs.readFile(playDefinitionPath, 'utf8'));
        
        const browser = await chromium.launch({ headless: true });
        const context = await browser.newContext({ viewport: CONFIG.viewport });
        const page = await context.newPage();
        
        const htmlPath = path.resolve(CONFIG.htmlFile);
        await page.goto(`file://${htmlPath}`);
        await page.waitForSelector('#playTitle', { timeout: CONFIG.timeout });
        
        const result = await generateSingleDiagram(page, playData);
        
        await browser.close();
        
        if (result.success) {
            console.log(`✓ Successfully generated: ${result.filename}`);
        } else {
            console.error(`✗ Failed to generate diagram: ${result.error}`);
            process.exit(1);
        }
        
    } catch (error) {
        console.error('Error generating custom diagram:', error.message);
        process.exit(1);
    }
}

// Main execution
async function main() {
    const args = process.argv.slice(2);
    
    if (args.length > 0) {
        // Generate single diagram from file
        await generateCustomDiagram(args[0]);
    } else {
        // Generate all sample diagrams
        await generateAllDiagrams();
    }
}

// Run if called directly
if (require.main === module) {
    main().catch(console.error);
}

module.exports = {
    generateAllDiagrams,
    generateCustomDiagram,
    SAMPLE_PLAYS
};