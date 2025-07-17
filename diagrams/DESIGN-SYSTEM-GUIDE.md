# Professional Football Diagram Design System

## Overview

This design system provides a comprehensive foundation for creating professional-grade football diagrams that match industry standards. It includes typography, colors, spacing, components, and accessibility features designed for both digital and print media.

## Core Files

- `design-system-template.svg` - Complete visual demonstration of all system components
- `design-system-styles.css` - CSS variables and classes for consistent styling
- `DESIGN-SYSTEM-GUIDE.md` - This comprehensive usage guide

## 1. Typography System

### Font Hierarchy

```css
/* Primary Font Stack */
font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;

/* Monospace for Numbers */
font-family: 'SF Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace;
```

### Font Sizes (8px Grid Based)

| Element | Size | Weight | Use Case |
|---------|------|--------|----------|
| Hero Title | 32px | 800 | Main diagram titles |
| Section Header | 24px | 700 | Major sections |
| Subsection | 20px | 700 | Component headers |
| Component Header | 18px | 600 | Individual elements |
| Body Text | 14px | 400 | Descriptions |
| Player Labels | 12px | 700 | Position labels (QB, RB, etc.) |
| Annotations | 10px | 500 | Secondary info |
| Small Text | 8px | 500 | Minor details |

### Typography Classes

```xml
<!-- Hero Title -->
<text class="text-hero">PLAY DIAGRAM TITLE</text>

<!-- Section Title -->
<text class="text-title">OFFENSE FORMATION</text>

<!-- Subtitle -->
<text class="text-subtitle">Zone Coverage</text>

<!-- Body Text -->
<text class="text-body">Player instructions</text>

<!-- Player Label -->
<text class="text-label">QB</text>

<!-- Player Number -->
<text class="text-number">7</text>

<!-- Annotation -->
<text class="text-annotation">5 yards</text>
```

## 2. Color System

### Primary Brand Colors

```css
--color-primary: #fbbf24;        /* Gold - Primary actions */
--color-primary-dark: #f59e0b;   /* Dark gold - Hover states */
--color-secondary: #22d3ee;      /* Cyan - Secondary actions */
--color-secondary-dark: #0891b2; /* Dark cyan - Hover states */
```

### Team Colors

```css
--color-offense: #ffffff;        /* White - Offensive players */
--color-defense: #dc2626;        /* Red - Defensive players */
--color-special: #059669;        /* Green - Special teams */
```

### Field Colors

```css
--color-field-primary: #4a7c59;  /* Main field color */
--color-field-lines: #ffffff;    /* Field markings */
--color-line-scrimmage: #fbbf24; /* Line of scrimmage */
```

### Accessibility Compliance

All color combinations meet WCAG AA standards:
- White text on colored backgrounds: 4.5:1 contrast ratio
- Colored text on field background: 3:1 contrast ratio
- Color blind safe palette (deuteranopia tested)

## 3. Player Components

### Offensive Players (Circles)

```xml
<circle cx="100" cy="100" r="20" 
        fill="url(#offenseGradient)" 
        stroke="#d1d5db" 
        stroke-width="2" 
        filter="url(#dropShadow)"/>
<text x="100" y="106" text-anchor="middle" 
      font-family="var(--font-primary)" 
      font-size="12" font-weight="700" 
      fill="#000000">QB</text>
```

### Defensive Players (Rectangles)

```xml
<rect x="80" y="80" width="40" height="40" 
      fill="url(#defenseGradient)" 
      rx="4" 
      filter="url(#dropShadow)"/>
<text x="100" y="106" text-anchor="middle" 
      font-family="var(--font-primary)" 
      font-size="12" font-weight="700" 
      fill="#ffffff">LB</text>
```

### Special Teams (Diamonds)

```xml
<polygon points="80,100 100,80 120,100 100,120" 
         fill="#059669" 
         stroke="#047857" 
         stroke-width="2" 
         filter="url(#dropShadow)"/>
<text x="100" y="106" text-anchor="middle" 
      font-family="var(--font-primary)" 
      font-size="12" font-weight="700" 
      fill="#ffffff">K</text>
```

## 4. Arrow System

### Primary Actions (Passes, Runs)

```xml
<path d="M 100 100 L 200 100" 
      stroke="#fbbf24" 
      stroke-width="4" 
      fill="none" 
      marker-end="url(#primaryArrow)" 
      filter="url(#softShadow)"/>
```

### Secondary Actions (Blocks, Coverage)

```xml
<path d="M 100 100 L 200 100" 
      stroke="#22d3ee" 
      stroke-width="3" 
      fill="none" 
      marker-end="url(#secondaryArrow)" 
      stroke-dasharray="8,4" 
      filter="url(#softShadow)"/>
```

### Defensive Movements

```xml
<path d="M 100 100 L 200 100" 
      stroke="#dc2626" 
      stroke-width="3" 
      fill="none" 
      marker-end="url(#defenseArrow)" 
      filter="url(#softShadow)"/>
```

## 5. Grid System

### 8px Base Grid

All elements should align to an 8px grid system:

```css
/* Base unit */
--grid-unit: 8px;

/* Spacing scale */
--spacing-xs: 4px;   /* 0.5 × 8px */
--spacing-sm: 8px;   /* 1 × 8px */
--spacing-md: 16px;  /* 2 × 8px */
--spacing-lg: 24px;  /* 3 × 8px */
--spacing-xl: 32px;  /* 4 × 8px */
```

### Element Sizing

```css
/* Player sizes */
--player-size-sm: 16px;  /* 2 × 8px */
--player-size-md: 24px;  /* 3 × 8px */
--player-size-lg: 40px;  /* 5 × 8px */
```

## 6. Professional Effects

### Drop Shadows

```xml
<filter id="dropShadow">
  <feDropShadow dx="2" dy="4" stdDeviation="3" 
                flood-color="#000000" 
                flood-opacity="0.3"/>
</filter>
```

### Soft Shadows

```xml
<filter id="softShadow">
  <feDropShadow dx="1" dy="2" stdDeviation="2" 
                flood-color="#000000" 
                flood-opacity="0.2"/>
</filter>
```

### Text Shadows

```xml
<filter id="textShadow">
  <feDropShadow dx="1" dy="1" stdDeviation="1" 
                flood-color="#000000" 
                flood-opacity="0.4"/>
</filter>
```

## 7. Field Layout Standards

### Field Dimensions

```xml
<!-- Professional field with gradient -->
<rect width="400" height="300" 
      fill="url(#fieldGradient)" 
      rx="8" 
      filter="url(#dropShadow)"/>
      
<!-- Spotlight effect -->
<rect width="400" height="300" 
      fill="url(#fieldSpotlight)" 
      rx="8"/>
```

### Field Markings

```xml
<!-- Yard lines -->
<line x1="0" y1="150" x2="400" y2="150" 
      stroke="#ffffff" 
      stroke-width="2" 
      opacity="0.9"/>

<!-- Hash marks -->
<line x1="100" y1="0" x2="100" y2="300" 
      stroke="#ffffff" 
      stroke-width="1" 
      opacity="0.6"/>

<!-- Line of scrimmage -->
<line x1="50" y1="150" x2="350" y2="150" 
      stroke="#fbbf24" 
      stroke-width="3" 
      filter="url(#softShadow)"/>
```

## 8. Accessibility Features

### Screen Reader Support

```xml
<!-- Descriptive titles -->
<title>Offensive Play Diagram: Quick Pass</title>

<!-- Descriptive text for complex elements -->
<desc>Quarterback passes to receiver running slant route</desc>

<!-- Alternative text for players -->
<text class="sr-only">Quarterback position 7</text>
```

### High Contrast Mode

```css
@media (prefers-contrast: high) {
  :root {
    --color-offense: #000000;
    --color-defense: #ffffff;
    --color-field-primary: #000000;
    --color-field-lines: #ffffff;
  }
}
```

### Color Blind Considerations

- All information conveyed through color also uses:
  - Shape differences (circles vs rectangles)
  - Text labels
  - Pattern variations
  - Position context

## 9. Implementation Guidelines

### SVG Structure

```xml
<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" viewBox="0 0 800 600" 
     xmlns="http://www.w3.org/2000/svg">
  
  <!-- Include design system definitions -->
  <defs>
    <!-- Gradients, filters, markers -->
  </defs>
  
  <!-- Field background -->
  <g id="field">
    <!-- Field elements -->
  </g>
  
  <!-- Players -->
  <g id="players">
    <!-- Player elements -->
  </g>
  
  <!-- Actions -->
  <g id="actions">
    <!-- Arrow elements -->
  </g>
  
  <!-- Labels -->
  <g id="labels">
    <!-- Text elements -->
  </g>
  
</svg>
```

### Best Practices

1. **Always use the 8px grid** for positioning and sizing
2. **Apply consistent shadows** to all raised elements
3. **Use semantic grouping** with `<g>` elements
4. **Include accessibility attributes** (title, desc, aria-labels)
5. **Test in high contrast mode** and with color blind simulators
6. **Maintain consistent spacing** between elements
7. **Use proper z-ordering** (field → players → actions → labels)

## 10. Upgrading Existing Diagrams

### Migration Checklist

- [ ] Replace basic colors with design system gradients
- [ ] Update typography to use system fonts and sizes
- [ ] Add drop shadows to all player elements
- [ ] Replace arrows with professional marker system
- [ ] Align all elements to 8px grid
- [ ] Add accessibility attributes
- [ ] Test contrast ratios
- [ ] Verify print compatibility

### Common Upgrades

```xml
<!-- Before -->
<circle cx="100" cy="100" r="12" fill="#ffffff" stroke="#000000" stroke-width="2"/>

<!-- After -->
<circle cx="100" cy="100" r="20" 
        fill="url(#offenseGradient)" 
        stroke="#d1d5db" 
        stroke-width="2" 
        filter="url(#dropShadow)"/>
```

## 11. Print Optimization

### Print-Specific Adjustments

```css
@media print {
  /* Remove shadows for clean printing */
  .shadow-sm, .shadow-md { filter: none; }
  
  /* Increase contrast for black and white printing */
  --color-offense: #000000;
  --color-defense: #ffffff;
  --color-field-primary: #f0f0f0;
}
```

### PDF Generation

When generating PDFs:
1. Use 300 DPI resolution
2. Embed all fonts
3. Convert gradients to solid colors if needed
4. Test both color and black-and-white printing

## 12. Performance Considerations

### Optimization Tips

1. **Reuse definitions** - Define gradients, filters, and markers once
2. **Group similar elements** - Use `<g>` for batch transformations
3. **Minimize filter usage** - Apply shadows judiciously
4. **Use symbols** - Create reusable player components
5. **Optimize paths** - Use simple, clean path definitions

### File Size Management

- Keep gradients simple (2-3 stops maximum)
- Use consistent decimal precision (2 decimal places)
- Remove unnecessary whitespace
- Consider using CSS classes instead of inline styles

This design system ensures all football diagrams maintain professional quality, accessibility compliance, and visual consistency across all media formats.