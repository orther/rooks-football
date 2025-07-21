// Shared Components for Rooks Football System
(function() {
    'use strict';
    
    // Page configurations
    const PAGE_CONFIGS = {
        // Root level pages
        'home': {
            title: 'Rooks 2025 - Pop Warner 8v8 Limited Contact Flag Football',
            tagline: 'Complete System for First-Time Coaches & Parents',
            logoPath: 'assets/rooks-logo-v2.svg',
            basePath: '',
            footerMessage: 'Built for successful 8v8 contact flag football coaching.',
            footerExtra: 'Remember: Our success isn\'t measured by wins and losses, but by kids who love playing football!'
        },
        'offense': {
            title: 'Offensive Playbook - Rooks 8v8 Flag Football',
            tagline: '5 Simple Plays for Success',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Simple execution beats complex plays!'
        },
        'defense': {
            title: 'Defensive Schemes - Rooks 8v8 Flag Football',
            tagline: '3 Defensive Schemes to Stop Everything',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Simple, disciplined defense wins games!'
        },
        'teaching': {
            title: 'Teaching System - Rooks 8v8 Flag Football',
            tagline: 'Age-Specific Coaching Techniques',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Great teachers build great players and great people!'
        },
        'practice': {
            title: 'Practice Plans - Rooks 8v8 Flag Football',
            tagline: '4-Week Progressive Training System',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Great practices build great teams!'
        },
        'gameday': {
            title: 'Game Day Guide - Rooks 8v8 Flag Football',
            tagline: 'Everything You Need for Game Day Success',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Great coaching creates great memories!'
        },
        'rules': {
            title: 'Official Rules - Rooks 8v8 Flag Football',
            tagline: '2024 WCC Flag Football - Complete Rule Reference',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Rule compliance ensures safe, fun football for everyone!'
        },
        'print': {
            title: 'Printable Resources - Rooks 8v8 Flag Football',
            tagline: 'Quick Reference Sheets for Coaches',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Prepared coaches build confident teams!'
        },
        // Play-specific pages
        'power-run': {
            title: 'Power Run Play - Rooks 8v8 Flag Football',
            tagline: 'Short Yardage Workhorse Play',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Remember: Simple execution beats complex plays!'
        },
        'quick-slant': {
            title: 'Quick Slant Play - Rooks 8v8 Flag Football',
            tagline: 'Bread & Butter Passing Play',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Remember: Quick beats complex - trust your timing!'
        },
        'deep-post': {
            title: 'Deep Post Play - Rooks 8v8 Flag Football',
            tagline: 'Big Play Special',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Remember: Big plays require big patience - trust the system!'
        },
        'sweep-right': {
            title: 'Sweep Right Play - Rooks 8v8 Flag Football',
            tagline: 'Outside Running Attack',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Remember: Get to the edge, then cut upfield!'
        },
        'pick-play': {
            title: 'Pick Play - Rooks 8v8 Flag Football',
            tagline: 'Coordinated Passing Attack',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Remember: Timing between WRs is critical!'
        },
        '44-zone': {
            title: '4-4 Zone Defense - Rooks 8v8 Flag Football',
            tagline: 'Base Defensive Scheme',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Zone discipline and teamwork win games!'
        },
        'goal-line': {
            title: 'Goal Line Defense - Rooks 8v8 Flag Football',
            tagline: 'Short Yardage Stopper',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Aggressive gap control stops everything!'
        },
        'prevent': {
            title: 'Prevent Defense - Rooks 8v8 Flag Football',
            tagline: 'Big Play Prevention',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../',
            footerMessage: 'Smart coverage prevents big plays!'
        },
        // Teaching guide pages
        'three-step-drop': {
            title: '3-Step Drop Technique - Rooks 8v8 Flag Football',
            tagline: 'QB Fundamentals for Young Players',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Building confident quarterbacks, one step at a time!'
        },
        'qb-rb-handoff': {
            title: 'QB to RB Handoff - Rooks 8v8 Flag Football',
            tagline: 'Partnership Fundamentals',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Great partnerships make great plays!'
        },
        'gap-running': {
            title: 'Gap Running Technique - Rooks 8v8 Flag Football',
            tagline: 'Finding and Hitting Open Spaces',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../',
            footerMessage: 'Find the gap, hit it fast, and keep running!'
        }
    };
    
    // Create header HTML
    function createHeader(pageKey) {
        const config = PAGE_CONFIGS[pageKey];
        if (!config) return '';
        
        // Determine the root href based on base path
        const rootHref = config.basePath === '' ? '#' : config.basePath;
        
        return `
        <header class="header">
            <div class="container">
                <div class="header-content">
                    <a href="${rootHref}" class="logo-link">
                        <img src="${config.logoPath}" alt="Rooks Logo" class="logo">
                    </a>
                    <div class="header-text">
                        <h1>${config.title}</h1>
                        <p class="tagline">${config.tagline}</p>
                    </div>
                </div>
            </div>
        </header>`;
    }
    
    // Create navigation HTML
    function createNavigation(pageKey, activePage) {
        const config = PAGE_CONFIGS[pageKey];
        if (!config) return '';
        
        const basePath = config.basePath;
        
        // Define navigation sections
        const navSections = {
            'home': { name: 'Home', href: basePath || '#', key: 'home' },
            'playbook': { 
                name: 'Playbook', 
                key: 'playbook',
                items: [
                    { name: 'Offense Overview', href: `${basePath}offense/`, key: 'offense' },
                    { name: 'Power Run', href: `${basePath}offense/power-run.html`, key: 'power-run' },
                    { name: 'Quick Slant', href: `${basePath}offense/quick-slant.html`, key: 'quick-slant' },
                    { name: 'Deep Post', href: `${basePath}offense/deep-post.html`, key: 'deep-post' },
                    { name: 'Sweep Right', href: `${basePath}offense/sweep-right.html`, key: 'sweep-right' },
                    { name: 'Pick Play', href: `${basePath}offense/pick-play.html`, key: 'pick-play' },
                    { name: 'Defense Overview', href: `${basePath}defense/`, key: 'defense' },
                    { name: '4-4 Zone', href: `${basePath}defense/basic-44-zone.html`, key: '44-zone' },
                    { name: 'Goal Line', href: `${basePath}defense/goal-line-defense.html`, key: 'goal-line' },
                    { name: 'Prevent', href: `${basePath}defense/prevent-defense.html`, key: 'prevent' }
                ]
            },
            'coaching': { 
                name: 'Coaching', 
                key: 'coaching',
                items: [
                    { name: 'Teaching Overview', href: `${basePath}teaching/`, key: 'teaching' },
                    { name: '3-Step Drop', href: `${basePath}teaching/three-step-drop.html`, key: 'three-step-drop' },
                    { name: 'QB-RB Handoff', href: `${basePath}teaching/qb-rb-handoff.html`, key: 'qb-rb-handoff' },
                    { name: 'Gap Running', href: `${basePath}teaching/gap-running.html`, key: 'gap-running' }
                ]
            },
            'planning': { 
                name: 'Planning', 
                key: 'planning',
                items: [
                    { name: 'Practice Plans', href: `${basePath}practice/`, key: 'practice' },
                    { name: 'Game Day Guide', href: `${basePath}gameday/`, key: 'gameday' },
                    { name: 'Rules', href: `${basePath}rules/`, key: 'rules' }
                ]
            },
            'resources': { 
                name: 'Resources', 
                key: 'resources',
                items: [
                    { name: 'Print Materials', href: `${basePath}print/`, key: 'print' },
                    { name: 'Complete Playsheet', href: `${basePath}print/complete-playsheet.html`, key: 'complete-playsheet' },
                    { name: 'Offensive Sheet', href: `${basePath}print/offensive-sheet.html`, key: 'offensive-sheet' },
                    { name: 'Defensive Sheet', href: `${basePath}print/defensive-sheet.html`, key: 'defensive-sheet' }
                ]
            }
        };
        
        // Helper function to check if current page is in section
        function isInSection(sectionItems, activePage) {
            if (!sectionItems) return false;
            return sectionItems.some(item => item.key === activePage);
        }
        
        // Determine active section
        let activeSection = 'home';
        for (const [sectionKey, section] of Object.entries(navSections)) {
            if (section.key === activePage || (section.items && isInSection(section.items, activePage))) {
                activeSection = sectionKey;
                break;
            }
        }
        
        // Generate main navigation
        const mainNavItems = Object.values(navSections).map(section => {
            const isActive = activeSection === section.key;
            const count = section.items ? section.items.length : '';
            const countAttr = section.items ? ` data-count="${count}"` : '';
            
            if (section.items) {
                return `<li><a href="#" data-section="${section.key}"${countAttr} class="${isActive ? 'active' : ''}">${section.name}</a></li>`;
            } else {
                return `<li><a href="${section.href}" class="${isActive ? 'active' : ''}">${section.name}</a></li>`;
            }
        }).join('\n                    ');
        
        // Generate sub navigation sections
        const subNavSections = Object.entries(navSections).map(([sectionKey, section]) => {
            if (!section.items) return '';
            
            const isActive = activeSection === sectionKey;
            const subItems = section.items.map(item => 
                `<li><a href="${item.href}" class="${activePage === item.key ? 'active' : ''}">${item.name}</a></li>`
            ).join('\n                            ');
            
            return `
                        <div class="nav-section ${isActive ? 'active' : ''}" data-section="${sectionKey}">
                            <ul>
                                ${subItems}
                            </ul>
                        </div>`;
        }).join('');
        
        // Mobile navigation (simplified dropdown version for mobile)
        const mobileNavItems = Object.values(navSections).map(section => {
            if (section.items) {
                const isActive = activeSection === section.key;
                const subItemsHtml = section.items.map(item => 
                    `<li><a href="${item.href}" class="${activePage === item.key ? 'active' : ''}">${item.name}</a></li>`
                ).join('\n                        ');
                
                return `<li class="dropdown${isActive ? ' active' : ''}">
                        <a href="#" class="dropdown-toggle">${section.name}</a>
                        <ul class="dropdown-menu">
                            ${subItemsHtml}
                        </ul>
                    </li>`;
            } else {
                return `<li><a href="${section.href}" class="${activeSection === section.key ? 'active' : ''}">${section.name}</a></li>`;
            }
        }).join('\n                ');
        
        return `
        <nav class="nav">
            <div class="container">
                <!-- Desktop Navigation -->
                <div class="nav-main">
                    <ul>
                        ${mainNavItems}
                    </ul>
                </div>
                <div class="nav-sub">
                    ${subNavSections}
                </div>
                
                <!-- Mobile Navigation -->
                <div class="hamburger" id="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <ul id="nav-menu" class="mobile-nav">
                    ${mobileNavItems}
                </ul>
            </div>
            <div class="nav-overlay" id="nav-overlay"></div>
        </nav>`;
    }
    
    // Create footer HTML
    function createFooter(pageKey) {
        const config = PAGE_CONFIGS[pageKey];
        if (!config) return '';
        
        let footerContent = `<p>&copy; 2025 Rooks Football. ${config.footerMessage}</p>`;
        
        // Add extra footer content if available (like home page)
        if (config.footerExtra) {
            footerContent += `\n            <p>${config.footerExtra}</p>`;
        }
        
        return `
        <footer class="footer">
            <div class="container">
                ${footerContent}
            </div>
        </footer>`;
    }
    
    // Initialize shared components
    window.RooksSharedComponents = {
        init: function(pageKey, activePage) {
            const headerPlaceholder = document.querySelector('[data-include="header"]');
            const navPlaceholder = document.querySelector('[data-include="navigation"]');
            const footerPlaceholder = document.querySelector('[data-include="footer"]');
            
            if (headerPlaceholder) {
                headerPlaceholder.outerHTML = createHeader(pageKey);
            }
            
            if (navPlaceholder) {
                navPlaceholder.outerHTML = createNavigation(pageKey, activePage || pageKey);
                
                // Initialize mobile navigation after DOM elements are created
                // Use setTimeout to ensure DOM has been fully updated
                setTimeout(function() {
                    if (window.RooksMobileNav && window.RooksMobileNav.init) {
                        window.RooksMobileNav.init();
                    }
                }, 0);
            }
            
            if (footerPlaceholder) {
                footerPlaceholder.outerHTML = createFooter(pageKey);
            }
        }
    };
    
})();