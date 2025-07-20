/**
 * Custom Football Diagram Extension for Mermaid.js
 * Generates professional football play diagrams using existing design system
 */

// Import design system styles
const DESIGN_SYSTEM = {
    colors: {
        primary: '#fbbf24',
        primaryDark: '#f59e0b',
        secondary: '#22d3ee',
        secondaryDark: '#0891b2',
        offense: '#ffffff',
        offenseStroke: '#d1d5db',
        defense: '#dc2626',
        defenseDark: '#b91c1c',
        field: '#4a7c59',
        fieldDark: '#3e6b4a',
        fieldLines: '#ffffff',
        lineOfScrimmage: '#fbbf24',
        pass: '#f97316',
        passSecondary: '#ea580c',
        blocking: '#0891b2',
        route: '#059669'
    },
    fonts: {
        primary: "'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
        monospace: "'SF Mono', 'Monaco', 'Cascadia Code', 'Roboto Mono', monospace"
    },
    sizes: {
        playerRadius: 56,
        playerLarge: 64,
        strokeWidth: 8,
        arrowStroke: 16,
        fieldWidth: 1600,
        fieldHeight: 1200,
        scaleFactor: 4
    },
    coordinates: {
        // Define field zones for proper scaling
        endZone: { top: 0, bottom: 200 },
        defenseSecondary: { top: 200, bottom: 400 },
        defenseFront: { top: 400, bottom: 550 },
        lineOfScrimmage: 600,
        offenseBackfield: { top: 650, bottom: 750 },
        offenseSlots: { top: 750, bottom: 900 },
        offenseEndzone: { top: 900, bottom: 1200 },
        
        // Field margins for player positioning
        leftMargin: 200,
        rightMargin: 1400,
        centerX: 800,
        
        // Route scaling factors based on field size
        routeScale: {
            short: 120,    // 3-5 yards
            medium: 200,   // 8-12 yards  
            long: 320,     // 15-20 yards
            deep: 480      // 25+ yards
        }
    }
};

// Utility functions for coordinate calculations
function ensureBounds(x, y) {
    // Keep coordinates within field boundaries with padding
    const padding = 50;
    const boundedX = Math.max(padding, Math.min(DESIGN_SYSTEM.sizes.fieldWidth - padding, x));
    const boundedY = Math.max(padding, Math.min(DESIGN_SYSTEM.sizes.fieldHeight - padding, y));
    return [boundedX, boundedY];
}

function calculateRouteEndpoint(startX, startY, routeType) {
    const coord = DESIGN_SYSTEM.coordinates;
    let endX = startX;
    let endY = startY;
    
    switch (routeType) {
        case 'slant':
            endX = startX + (startX < coord.centerX ? coord.routeScale.short : -coord.routeScale.short);
            endY = startY - coord.routeScale.short;
            break;
        case 'post':
            endX = coord.centerX + (startX < coord.centerX ? coord.routeScale.medium : -coord.routeScale.medium);
            endY = startY - coord.routeScale.long;
            break;
        case 'comeback':
            endX = startX + (startX < coord.centerX ? -coord.routeScale.short : coord.routeScale.short);
            endY = startY - coord.routeScale.medium;
            break;
        case 'checkdown':
            endX = startX + (startX < coord.centerX ? -coord.routeScale.short : coord.routeScale.short);
            endY = startY + coord.routeScale.short * 0.5;
            break;
        default:
            endY = startY - coord.routeScale.medium;
    }
    
    return ensureBounds(endX, endY);
}

function getFieldZone(position) {
    const coord = DESIGN_SYSTEM.coordinates;
    const y = position[1];
    
    if (y <= coord.endZone.bottom) return 'endzone';
    if (y <= coord.defenseSecondary.bottom) return 'secondary';
    if (y <= coord.defenseFront.bottom) return 'front7';
    if (y <= coord.lineOfScrimmage + 50) return 'los';
    if (y <= coord.offenseBackfield.bottom) return 'backfield';
    if (y <= coord.offenseSlots.bottom) return 'slots';
    return 'offense_endzone';
}

// Generate football diagram SVG with separate timing data
async function generateFootballDiagram(playData) {
    const { title, formation, type, definition } = playData;
    
    // Create SVG container
    const svg = createSVGContainer();
    
    // Add field background and markings
    addFieldBackground(svg);
    addFieldMarkings(svg);
    
    // Add title
    addTitle(svg, title);
    
    // Add line of scrimmage
    addLineOfScrimmage(svg);
    
    // Add players
    addPlayers(svg, definition.offense, 'offense');
    addPlayers(svg, definition.defense, 'defense');
    
    // Add actions (routes, passes, blocks, etc.)
    if (definition.actions) {
        addActions(svg, definition.actions, definition);
    }
    
    // Add legend (but not timing - that goes to HTML)
    addLegend(svg);
    
    // Generate timing data separately
    const timingSteps = definition.actions ? generateTimingSteps(definition.actions) : [];
    
    // Convert SVG to string
    const svgString = new XMLSerializer().serializeToString(svg);
    
    // Return both SVG and timing data
    return {
        svg: svgString,
        timing: timingSteps,
        title: title,
        formation: formation,
        type: type
    };
}

// Create SVG container with professional styling
function createSVGContainer() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', DESIGN_SYSTEM.sizes.fieldWidth);
    svg.setAttribute('height', DESIGN_SYSTEM.sizes.fieldHeight);
    svg.setAttribute('viewBox', `0 0 ${DESIGN_SYSTEM.sizes.fieldWidth} ${DESIGN_SYSTEM.sizes.fieldHeight}`);
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    
    // Add professional gradients and filters
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Field gradient
    const fieldGradient = createGradient('fieldGradient', [
        { offset: '0%', color: '#5a8a6b' },
        { offset: '30%', color: '#4a7c59' },
        { offset: '70%', color: '#3e6b4a' },
        { offset: '100%', color: '#2d5035' }
    ]);
    
    // Spotlight effect
    const spotlightGradient = createRadialGradient('fieldSpotlight', [
        { offset: '0%', color: '#ffffff', opacity: '0.15' },
        { offset: '100%', color: '#ffffff', opacity: '0.02' }
    ]);
    
    // Player gradients
    const offenseGradient = createGradient('offenseGradient', [
        { offset: '0%', color: '#ffffff' },
        { offset: '100%', color: '#f0f0f0' }
    ]);
    
    const defenseGradient = createGradient('defenseGradient', [
        { offset: '0%', color: '#dc2626' },
        { offset: '100%', color: '#b91c1c' }
    ]);
    
    // Professional shadows
    const dropShadow = createDropShadow('dropShadow', 2, 4, 3, 0.3);
    const softShadow = createDropShadow('softShadow', 1, 2, 2, 0.2);
    const textShadow = createDropShadow('textShadow', 1, 1, 1, 0.4);
    
    // Arrow markers
    const primaryArrow = createArrowMarker('primaryArrow', DESIGN_SYSTEM.colors.primary, DESIGN_SYSTEM.colors.primaryDark);
    const passArrow = createArrowMarker('passArrow', DESIGN_SYSTEM.colors.pass, DESIGN_SYSTEM.colors.passSecondary);
    const blockingArrow = createArrowMarker('blockingArrow', DESIGN_SYSTEM.colors.blocking, DESIGN_SYSTEM.colors.secondaryDark);
    const routeArrow = createArrowMarker('routeArrow', DESIGN_SYSTEM.colors.route, '#047857');
    
    // Add all elements to defs
    defs.appendChild(fieldGradient);
    defs.appendChild(spotlightGradient);
    defs.appendChild(offenseGradient);
    defs.appendChild(defenseGradient);
    defs.appendChild(dropShadow);
    defs.appendChild(softShadow);
    defs.appendChild(textShadow);
    defs.appendChild(primaryArrow);
    defs.appendChild(passArrow);
    defs.appendChild(blockingArrow);
    defs.appendChild(routeArrow);
    
    svg.appendChild(defs);
    
    return svg;
}

// Create linear gradient
function createGradient(id, stops) {
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', id);
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '0%');
    gradient.setAttribute('y2', '100%');
    
    stops.forEach(stop => {
        const stopElement = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stopElement.setAttribute('offset', stop.offset);
        stopElement.setAttribute('style', `stop-color:${stop.color};stop-opacity:${stop.opacity || 1}`);
        gradient.appendChild(stopElement);
    });
    
    return gradient;
}

// Create radial gradient
function createRadialGradient(id, stops) {
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
    gradient.setAttribute('id', id);
    gradient.setAttribute('cx', '50%');
    gradient.setAttribute('cy', '30%');
    gradient.setAttribute('r', '60%');
    
    stops.forEach(stop => {
        const stopElement = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stopElement.setAttribute('offset', stop.offset);
        stopElement.setAttribute('style', `stop-color:${stop.color};stop-opacity:${stop.opacity || 1}`);
        gradient.appendChild(stopElement);
    });
    
    return gradient;
}

// Create drop shadow filter
function createDropShadow(id, dx, dy, stdDeviation, opacity) {
    const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
    filter.setAttribute('id', id);
    filter.setAttribute('x', '-50%');
    filter.setAttribute('y', '-50%');
    filter.setAttribute('width', '200%');
    filter.setAttribute('height', '200%');
    
    const feDropShadow = document.createElementNS('http://www.w3.org/2000/svg', 'feDropShadow');
    feDropShadow.setAttribute('dx', dx);
    feDropShadow.setAttribute('dy', dy);
    feDropShadow.setAttribute('stdDeviation', stdDeviation);
    feDropShadow.setAttribute('flood-color', '#000000');
    feDropShadow.setAttribute('flood-opacity', opacity);
    
    filter.appendChild(feDropShadow);
    return filter;
}

// Create arrow marker
function createArrowMarker(id, fillColor, strokeColor) {
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', id);
    marker.setAttribute('markerWidth', '20');
    marker.setAttribute('markerHeight', '12');
    marker.setAttribute('refX', '16');
    marker.setAttribute('refY', '6');
    marker.setAttribute('orient', 'auto');
    marker.setAttribute('markerUnits', 'strokeWidth');
    
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', '0 0, 20 6, 0 12');
    polygon.setAttribute('fill', fillColor);
    polygon.setAttribute('stroke', strokeColor);
    polygon.setAttribute('stroke-width', '1.2');
    polygon.setAttribute('opacity', '0.85');
    polygon.setAttribute('filter', 'url(#softShadow)');
    
    marker.appendChild(polygon);
    return marker;
}

// Add field background
function addFieldBackground(svg) {
    // Main field background
    const fieldBg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    fieldBg.setAttribute('width', DESIGN_SYSTEM.sizes.fieldWidth);
    fieldBg.setAttribute('height', DESIGN_SYSTEM.sizes.fieldHeight);
    fieldBg.setAttribute('fill', 'url(#fieldGradient)');
    svg.appendChild(fieldBg);
    
    // Spotlight effect
    const spotlight = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    spotlight.setAttribute('width', DESIGN_SYSTEM.sizes.fieldWidth);
    spotlight.setAttribute('height', DESIGN_SYSTEM.sizes.fieldHeight);
    spotlight.setAttribute('fill', 'url(#fieldSpotlight)');
    svg.appendChild(spotlight);
}

// Add field markings
function addFieldMarkings(svg) {
    // Field boundary
    const boundary = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    boundary.setAttribute('x', '0');
    boundary.setAttribute('y', '0');
    boundary.setAttribute('width', DESIGN_SYSTEM.sizes.fieldWidth);
    boundary.setAttribute('height', DESIGN_SYSTEM.sizes.fieldHeight);
    boundary.setAttribute('fill', 'none');
    boundary.setAttribute('stroke', DESIGN_SYSTEM.colors.fieldLines);
    boundary.setAttribute('stroke-width', '8');
    boundary.setAttribute('opacity', '0.9');
    svg.appendChild(boundary);
    
    // Center line
    const centerLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    centerLine.setAttribute('x1', '0');
    centerLine.setAttribute('y1', '600');
    centerLine.setAttribute('x2', DESIGN_SYSTEM.sizes.fieldWidth);
    centerLine.setAttribute('y2', '600');
    centerLine.setAttribute('stroke', DESIGN_SYSTEM.colors.fieldLines);
    centerLine.setAttribute('stroke-width', '8');
    centerLine.setAttribute('opacity', '0.9');
    svg.appendChild(centerLine);
    
    // Yard lines
    const yardLines = [400, 800, 1200];
    yardLines.forEach(x => {
        if (x < DESIGN_SYSTEM.sizes.fieldWidth) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x);
            line.setAttribute('y1', '0');
            line.setAttribute('x2', x);
            line.setAttribute('y2', DESIGN_SYSTEM.sizes.fieldHeight);
            line.setAttribute('stroke', DESIGN_SYSTEM.colors.fieldLines);
            line.setAttribute('stroke-width', '4');
            line.setAttribute('opacity', '0.4');
            svg.appendChild(line);
        }
    });
}

// Add title
function addTitle(svg, title) {
    const titleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    titleText.setAttribute('x', DESIGN_SYSTEM.sizes.fieldWidth / 2);
    titleText.setAttribute('y', '96');
    titleText.setAttribute('text-anchor', 'middle');
    titleText.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
    titleText.setAttribute('font-size', '72');
    titleText.setAttribute('font-weight', '800');
    titleText.setAttribute('fill', DESIGN_SYSTEM.colors.fieldLines);
    titleText.setAttribute('filter', 'url(#textShadow)');
    titleText.setAttribute('letter-spacing', '2px');
    titleText.textContent = title.toUpperCase();
    svg.appendChild(titleText);
}

// Add line of scrimmage
function addLineOfScrimmage(svg) {
    const los = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    los.setAttribute('x1', '200');
    los.setAttribute('y1', '600');
    los.setAttribute('x2', '1400');
    los.setAttribute('y2', '600');
    los.setAttribute('stroke', DESIGN_SYSTEM.colors.lineOfScrimmage);
    los.setAttribute('stroke-width', '16');
    los.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(los);
    
    // LOS label
    const losLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    losLabel.setAttribute('x', '128');
    losLabel.setAttribute('y', '580');
    losLabel.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
    losLabel.setAttribute('font-size', '48');
    losLabel.setAttribute('font-weight', '700');
    losLabel.setAttribute('fill', DESIGN_SYSTEM.colors.primary);
    losLabel.setAttribute('filter', 'url(#textShadow)');
    losLabel.textContent = 'LOS';
    svg.appendChild(losLabel);
}

// Add players
function addPlayers(svg, players, team) {
    Object.entries(players).forEach(([playerId, player]) => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('transform', `translate(${player.position[0]}, ${player.position[1]})`);
        
        if (team === 'offense') {
            // Offensive players (circles)
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '0');
            circle.setAttribute('cy', '0');
            circle.setAttribute('r', DESIGN_SYSTEM.sizes.playerRadius);
            circle.setAttribute('fill', 'url(#offenseGradient)');
            circle.setAttribute('stroke', DESIGN_SYSTEM.colors.offenseStroke);
            circle.setAttribute('stroke-width', DESIGN_SYSTEM.sizes.strokeWidth);
            circle.setAttribute('filter', 'url(#dropShadow)');
            group.appendChild(circle);
        } else {
            // Defensive players (rectangles)
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', -DESIGN_SYSTEM.sizes.playerRadius);
            rect.setAttribute('y', -DESIGN_SYSTEM.sizes.playerRadius);
            rect.setAttribute('width', DESIGN_SYSTEM.sizes.playerRadius * 2);
            rect.setAttribute('height', DESIGN_SYSTEM.sizes.playerRadius * 2);
            rect.setAttribute('fill', 'url(#defenseGradient)');
            rect.setAttribute('rx', '3');
            rect.setAttribute('filter', 'url(#dropShadow)');
            group.appendChild(rect);
        }
        
        // Player label
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', '0');
        label.setAttribute('y', '5');
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
        label.setAttribute('font-size', '40');
        label.setAttribute('font-weight', '700');
        label.setAttribute('fill', team === 'offense' ? '#000000' : '#ffffff');
        label.textContent = player.label;
        group.appendChild(label);
        
        // Player number
        if (player.number) {
            const number = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            number.setAttribute('x', '0');
            number.setAttribute('y', team === 'offense' ? '120' : '-80');
            number.setAttribute('text-anchor', 'middle');
            number.setAttribute('font-family', DESIGN_SYSTEM.fonts.monospace);
            number.setAttribute('font-size', '32');
            number.setAttribute('font-weight', '600');
            number.setAttribute('fill', '#ffffff');
            number.textContent = player.number;
            group.appendChild(number);
        }
        
        svg.appendChild(group);
    });
}

// Add actions (routes, passes, blocks)
function addActions(svg, actions, definition) {
    actions.forEach(action => {
        switch (action.type) {
            case 'route':
                addRoute(svg, action, definition);
                break;
            case 'pass':
                addPass(svg, action, definition);
                break;
            case 'block':
                addBlock(svg, action, definition);
                break;
            case 'run':
                addRun(svg, action, definition);
                break;
            case 'handoff':
                addHandoff(svg, action, definition);
                break;
        }
    });
}

// Add route
function addRoute(svg, action, definition) {
    const player = definition.offense[action.from];
    if (!player) return;
    
    const [startX, startY] = player.position;
    const [endX, endY] = calculateRouteEndpoint(startX, startY, action.path);
    
    let path = '';
    
    // Generate path based on route type with proper coordinate calculations
    switch (action.path) {
        case 'slant':
            // Two-part slant route: stem then break
            const stemY = startY - DESIGN_SYSTEM.coordinates.routeScale.short * 0.6;
            const [stemEndX, stemEndY] = ensureBounds(startX, stemY);
            const [finalX, finalY] = ensureBounds(endX, endY);
            path = `M ${startX} ${startY} L ${stemEndX} ${stemEndY} L ${finalX} ${finalY}`;
            break;
        case 'post':
            // Vertical stem then break toward center
            const postStemY = startY - DESIGN_SYSTEM.coordinates.routeScale.medium;
            const [postStemEndX, postStemEndY] = ensureBounds(startX, postStemY);
            const [postFinalX, postFinalY] = ensureBounds(endX, endY);
            path = `M ${startX} ${startY} L ${postStemEndX} ${postStemEndY} L ${postFinalX} ${postFinalY}`;
            break;
        case 'comeback':
            // Deep stem then come back toward QB
            const comebackStemY = startY - DESIGN_SYSTEM.coordinates.routeScale.medium;
            const [comebackStemEndX, comebackStemEndY] = ensureBounds(startX, comebackStemY);
            const [comebackFinalX, comebackFinalY] = ensureBounds(endX, endY);
            path = `M ${startX} ${startY} L ${comebackStemEndX} ${comebackStemEndY} L ${comebackFinalX} ${comebackFinalY}`;
            break;
        case 'checkdown':
            // Simple short route toward backfield
            const [checkdownX, checkdownY] = ensureBounds(endX, endY);
            path = `M ${startX} ${startY} L ${checkdownX} ${checkdownY}`;
            break;
        default:
            // Simple vertical route
            const [defaultX, defaultY] = ensureBounds(endX, endY);
            path = `M ${startX} ${startY} L ${defaultX} ${defaultY}`;
    }
    
    const routePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    routePath.setAttribute('d', path);
    routePath.setAttribute('stroke', DESIGN_SYSTEM.colors.route);
    routePath.setAttribute('stroke-width', '12');
    routePath.setAttribute('fill', 'none');
    routePath.setAttribute('marker-end', 'url(#routeArrow)');
    routePath.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(routePath);
}

// Add pass
function addPass(svg, action, definition) {
    const fromPlayer = definition.offense[action.from];
    const toPlayer = definition.offense[action.to];
    
    if (!fromPlayer || !toPlayer) return;
    
    const [fromX, fromY] = fromPlayer.position;
    const [toX, toY] = toPlayer.position;
    
    // Calculate target position based on where the receiver will be
    // For passes, target the route endpoint rather than player's current position
    let targetX = toX;
    let targetY = toY;
    
    // If there's an action for this receiver's route, use that endpoint
    if (definition.actions) {
        const receiverRoute = definition.actions.find(a => a.type === 'route' && a.from === action.to);
        if (receiverRoute) {
            [targetX, targetY] = calculateRouteEndpoint(toX, toY, receiverRoute.path);
        }
    }
    
    // Ensure target is within bounds
    [targetX, targetY] = ensureBounds(targetX, targetY);
    
    // Calculate curved path for pass with proper bounds checking
    const controlX = (fromX + targetX) / 2;
    const controlY = Math.min(fromY, targetY) - DESIGN_SYSTEM.coordinates.routeScale.short;
    
    // Ensure control point is within bounds
    const [boundedControlX, boundedControlY] = ensureBounds(controlX, controlY);
    
    const path = `M ${fromX} ${fromY} Q ${boundedControlX} ${boundedControlY} ${targetX} ${targetY}`;
    
    const passPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    passPath.setAttribute('d', path);
    passPath.setAttribute('stroke', DESIGN_SYSTEM.colors.pass);
    passPath.setAttribute('stroke-width', '16');
    passPath.setAttribute('fill', 'none');
    passPath.setAttribute('marker-end', 'url(#passArrow)');
    passPath.setAttribute('stroke-dasharray', action.style === 'quick' ? '32,16' : 'none');
    passPath.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(passPath);
}

// Add block
function addBlock(svg, action, definition) {
    const blocker = definition.offense[action.from];
    const target = definition.defense[action.to];
    
    if (!blocker || !target) return;
    
    const [fromX, fromY] = blocker.position;
    const [toX, toY] = target.position;
    
    const blockPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    blockPath.setAttribute('d', `M ${fromX} ${fromY} L ${toX} ${toY}`);
    blockPath.setAttribute('stroke', DESIGN_SYSTEM.colors.blocking);
    blockPath.setAttribute('stroke-width', '12');
    blockPath.setAttribute('fill', 'none');
    blockPath.setAttribute('marker-end', 'url(#blockingArrow)');
    blockPath.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(blockPath);
}

// Add run
function addRun(svg, action, definition) {
    const player = definition.offense[action.from];
    if (!player) return;
    
    const [startX, startY] = player.position;
    const coord = DESIGN_SYSTEM.coordinates;
    
    // Calculate run direction and distance based on field position
    let endX = startX;
    let endY = startY;
    
    if (action.direction === 'inside') {
        // Inside run toward center of field
        endX = startX + (startX < coord.centerX ? coord.routeScale.short : -coord.routeScale.short);
        endY = startY - coord.routeScale.short;
    } else {
        // Outside run toward sideline
        endX = startX + (startX < coord.centerX ? -coord.routeScale.medium : coord.routeScale.medium);
        endY = startY - coord.routeScale.medium;
    }
    
    // Ensure the run stays within field boundaries
    const [boundedEndX, boundedEndY] = ensureBounds(endX, endY);
    
    const runPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    runPath.setAttribute('d', `M ${startX} ${startY} L ${boundedEndX} ${boundedEndY}`);
    runPath.setAttribute('stroke', DESIGN_SYSTEM.colors.primary);
    runPath.setAttribute('stroke-width', '20');
    runPath.setAttribute('fill', 'none');
    runPath.setAttribute('marker-end', 'url(#primaryArrow)');
    runPath.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(runPath);
}

// Add handoff
function addHandoff(svg, action, definition) {
    const fromPlayer = definition.offense[action.from];
    const toPlayer = definition.offense[action.to];
    
    if (!fromPlayer || !toPlayer) return;
    
    const [fromX, fromY] = fromPlayer.position;
    const [toX, toY] = toPlayer.position;
    
    const handoffPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    handoffPath.setAttribute('d', `M ${fromX} ${fromY} L ${toX} ${toY}`);
    handoffPath.setAttribute('stroke', DESIGN_SYSTEM.colors.secondary);
    handoffPath.setAttribute('stroke-width', '16');
    handoffPath.setAttribute('fill', 'none');
    handoffPath.setAttribute('stroke-dasharray', '24,12');
    handoffPath.setAttribute('filter', 'url(#softShadow)');
    svg.appendChild(handoffPath);
}

// Add legend
function addLegend(svg) {
    // Create isolated legend box aligned to top-right edge
    const legendWidth = 280;
    const legendHeight = 144;
    const padding = 24;
    const legendX = DESIGN_SYSTEM.sizes.fieldWidth - legendWidth - 32;
    const legendY = 32;
    
    const legendGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    legendGroup.setAttribute('transform', `translate(${legendX}, ${legendY})`);
    
    // Background box with rounded corners and subtle shadow
    const background = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    background.setAttribute('x', '0');
    background.setAttribute('y', '0');
    background.setAttribute('width', legendWidth);
    background.setAttribute('height', legendHeight);
    background.setAttribute('fill', 'rgba(0, 0, 0, 0.75)');
    background.setAttribute('stroke', 'rgba(255, 255, 255, 0.2)');
    background.setAttribute('stroke-width', '4');
    background.setAttribute('rx', '16');
    background.setAttribute('filter', 'url(#softShadow)');
    legendGroup.appendChild(background);
    
    // Legend title
    const title = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    title.setAttribute('x', padding);
    title.setAttribute('y', padding + 32);
    title.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
    title.setAttribute('font-size', '28');
    title.setAttribute('font-weight', '600');
    title.setAttribute('fill', '#ffffff');
    title.setAttribute('opacity', '0.9');
    title.textContent = 'LEGEND';
    legendGroup.appendChild(title);
    
    // Offense symbol
    const offenseCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    offenseCircle.setAttribute('cx', padding + 20);
    offenseCircle.setAttribute('cy', padding + 72);
    offenseCircle.setAttribute('r', '16');
    offenseCircle.setAttribute('fill', 'url(#offenseGradient)');
    offenseCircle.setAttribute('stroke', DESIGN_SYSTEM.colors.offenseStroke);
    offenseCircle.setAttribute('stroke-width', '2');
    offenseCircle.setAttribute('opacity', '0.9');
    legendGroup.appendChild(offenseCircle);
    
    const offenseLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    offenseLabel.setAttribute('x', padding + 48);
    offenseLabel.setAttribute('y', padding + 84);
    offenseLabel.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
    offenseLabel.setAttribute('font-size', '28');
    offenseLabel.setAttribute('font-weight', '400');
    offenseLabel.setAttribute('fill', '#ffffff');
    offenseLabel.setAttribute('opacity', '0.9');
    offenseLabel.textContent = 'Offense';
    legendGroup.appendChild(offenseLabel);
    
    // Defense symbol
    const defenseRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    defenseRect.setAttribute('x', padding + 4);
    defenseRect.setAttribute('y', padding + 100);
    defenseRect.setAttribute('width', '32');
    defenseRect.setAttribute('height', '32');
    defenseRect.setAttribute('fill', 'url(#defenseGradient)');
    defenseRect.setAttribute('rx', '4');
    defenseRect.setAttribute('stroke', DESIGN_SYSTEM.colors.defenseDark);
    defenseRect.setAttribute('stroke-width', '2');
    defenseRect.setAttribute('opacity', '0.9');
    legendGroup.appendChild(defenseRect);
    
    const defenseLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    defenseLabel.setAttribute('x', padding + 48);
    defenseLabel.setAttribute('y', padding + 124);
    defenseLabel.setAttribute('font-family', DESIGN_SYSTEM.fonts.primary);
    defenseLabel.setAttribute('font-size', '28');
    defenseLabel.setAttribute('font-weight', '400');
    defenseLabel.setAttribute('fill', '#ffffff');
    defenseLabel.setAttribute('opacity', '0.9');
    defenseLabel.textContent = 'Defense';
    legendGroup.appendChild(defenseLabel);
    
    svg.appendChild(legendGroup);
}


// Generate timing steps from actions
function generateTimingSteps(actions) {
    const steps = [];
    
    actions.forEach(action => {
        switch (action.type) {
            case 'route':
                steps.push(`${action.from} runs ${action.path} route`);
                break;
            case 'pass':
                steps.push(`${action.from} passes to ${action.to}`);
                break;
            case 'block':
                steps.push(`${action.from} blocks ${action.to}`);
                break;
            case 'run':
                steps.push(`${action.from} runs ${action.direction}`);
                break;
            case 'handoff':
                steps.push(`${action.from} hands off to ${action.to}`);
                break;
        }
    });
    
    return steps.slice(0, 4); // Limit to 4 steps for space
}

// Make functions available globally
window.generateFootballDiagram = generateFootballDiagram;
window.generateTimingSteps = generateTimingSteps;