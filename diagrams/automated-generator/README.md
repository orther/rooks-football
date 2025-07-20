# Football Diagram Generator

An automated system for generating professional football play diagrams using standardized definitions and your existing design system.

## Features

- **Text-based Play Definitions**: Define plays using simple JSON format
- **Professional Styling**: Integrates with your existing design system
- **Automated Generation**: Use Playwright to generate diagrams in batch
- **Multiple Formats**: Outputs SVG and PNG formats
- **Standardized Components**: Consistent player symbols, arrows, and styling
- **Interactive Generator**: Web-based interface for manual diagram creation

## Quick Start

1. **Install Dependencies**:
   ```bash
   npm install
   npm run install-playwright
   ```

2. **Generate Sample Diagrams**:
   ```bash
   npm run generate
   ```

3. **View Generated Diagrams**:
   Check the `generated-diagrams/` folder for SVG and PNG files.

## Usage

### Interactive Generator

1. **Start Local Server**:
   ```bash
   npm run serve
   ```

2. **Open in Browser**:
   Navigate to `http://localhost:8080/football-diagram-generator.html`

3. **Create Diagrams**:
   - Use the form to enter play details
   - Load example plays or create custom definitions
   - Generate and download diagrams

### Batch Generation

Generate all sample diagrams automatically:
```bash
npm run generate
```

### Custom Play Generation

Create a JSON file with your play definition and generate:
```bash
node playwright-automation.js path/to/your-play.json
```

## Play Definition Format

```json
{
  "title": "Play Name",
  "formation": "I-Formation",
  "type": "pass",
  "definition": {
    "offense": {
      "QB": { "position": [200, 200], "number": 7, "label": "QB" },
      "WR": { "position": [290, 170], "number": 8, "label": "WR", "route": "slant" }
    },
    "defense": {
      "DE": { "position": [150, 122], "number": 91, "label": "DE" },
      "LB": { "position": [120, 90], "number": 54, "label": "LB" }
    },
    "actions": [
      { "type": "route", "from": "WR", "path": "slant", "yards": 5 },
      { "type": "pass", "from": "QB", "to": "WR", "style": "quick" },
      { "type": "block", "from": "LT", "to": "DE" }
    ]
  }
}
```

## Player Definitions

### Offense Players (Circles)
- **position**: `[x, y]` coordinates on the field
- **number**: Player's jersey number
- **label**: Position abbreviation (QB, RB, WR, TE, etc.)
- **route**: Optional route type for receivers

### Defense Players (Rectangles)
- **position**: `[x, y]` coordinates on the field
- **number**: Player's jersey number
- **label**: Position abbreviation (DE, DT, LB, CB, S, etc.)

## Action Types

### Routes
```json
{ "type": "route", "from": "WR", "path": "slant", "yards": 5 }
```

**Available Route Types**:
- `slant` - Quick slant route
- `post` - Post route
- `comeback` - Comeback route
- `vertical` - Vertical/go route
- `checkdown` - Checkdown route

### Passes
```json
{ "type": "pass", "from": "QB", "to": "WR", "style": "quick" }
```

**Pass Styles**:
- `quick` - Quick pass (dashed line)
- `deep` - Deep pass (solid line)
- `screen` - Screen pass

### Blocks
```json
{ "type": "block", "from": "LT", "to": "DE" }
```

### Runs
```json
{ "type": "run", "from": "RB", "direction": "inside", "yards": 4 }
```

**Run Directions**:
- `inside` - Inside run
- `outside` - Outside run
- `power` - Power run

### Handoffs
```json
{ "type": "handoff", "from": "QB", "to": "RB" }
```

## Field Coordinate System

The field uses a 400x300 coordinate system:
- **Field Width**: 400 pixels
- **Field Height**: 300 pixels
- **Line of Scrimmage**: Y = 150 (center)
- **Offense**: Below line of scrimmage (Y > 150)
- **Defense**: Above line of scrimmage (Y < 150)

## Design System Integration

The generator automatically applies your existing design system:
- **Colors**: Uses your brand colors (gold, cyan, red, green)
- **Fonts**: Applies professional font stacks
- **Shadows**: Adds professional drop shadows
- **Gradients**: Uses field and player gradients
- **Styling**: Follows your design system guidelines

## File Structure

```
automated-generator/
├── football-diagram-generator.html    # Interactive web interface
├── football-diagram-extension.js     # Core diagram generation logic
├── playwright-automation.js          # Automated batch generation
├── package.json                     # Dependencies and scripts
├── README.md                        # This file
└── generated-diagrams/              # Output directory
    ├── quick-slant-pass.svg
    ├── quick-slant-pass.png
    ├── inside-run-play.svg
    ├── inside-run-play.png
    └── generation-report.json
```

## Automation Scripts

### Generate All Sample Plays
```bash
npm run generate
```

### Generate Custom Play
```bash
node playwright-automation.js my-play.json
```

### Test Generator
```bash
npm run test
```

## Browser Automation

The system uses Playwright to:
1. Launch a browser instance
2. Navigate to the generator page
3. Fill in play definitions
4. Generate SVG diagrams
5. Save files to disk
6. Generate PNG screenshots
7. Create summary reports

## Troubleshooting

### Common Issues

1. **Playwright Not Installed**:
   ```bash
   npm run install-playwright
   ```

2. **Port Already in Use**:
   Change the port in the serve script or kill the existing process

3. **Generation Timeouts**:
   Increase the timeout in `CONFIG.timeout` (playwright-automation.js)

4. **Missing Dependencies**:
   ```bash
   npm install
   ```

### Debug Mode

Run with visible browser for debugging:
```javascript
// In playwright-automation.js, change:
const browser = await chromium.launch({
    headless: false,  // Set to false for visible browser
    slowMo: 100      // Slow down for debugging
});
```

## Next Steps

1. **Add More Play Types**: Extend the system with special teams plays
2. **Custom Routes**: Add more complex route combinations
3. **Animation**: Add motion paths and timing sequences
4. **Export Formats**: Add PDF and other export options
5. **Template System**: Create reusable play templates

## Support

For issues or questions, check:
1. Generated logs in `generated-diagrams/generation-report.json`
2. Browser console for JavaScript errors
3. Playwright documentation for automation issues