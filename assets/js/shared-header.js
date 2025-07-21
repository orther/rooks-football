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
            basePath: ''
        },
        'offense': {
            title: 'Offensive Playbook - Rooks 8v8 Flag Football',
            tagline: '5 Simple Plays for Success',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'defense': {
            title: 'Defensive Schemes - Rooks 8v8 Flag Football',
            tagline: '3 Defensive Schemes to Stop Everything',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'teaching': {
            title: 'Teaching System - Rooks 8v8 Flag Football',
            tagline: 'Age-Specific Coaching Techniques',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'practice': {
            title: 'Practice Plans - Rooks 8v8 Flag Football',
            tagline: '4-Week Progressive Training System',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'gameday': {
            title: 'Game Day Guide - Rooks 8v8 Flag Football',
            tagline: 'Everything You Need for Game Day Success',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'rules': {
            title: 'Official Rules - Rooks 8v8 Flag Football',
            tagline: '2024 WCC Flag Football - Complete Rule Reference',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        'print': {
            title: 'Printable Resources - Rooks 8v8 Flag Football',
            tagline: 'Quick Reference Sheets for Coaches',
            logoPath: '../assets/rooks-logo-v2.svg',
            basePath: '../'
        },
        // Play-specific pages
        'power-run': {
            title: 'Power Run Play - Rooks 8v8 Flag Football',
            tagline: 'Short Yardage Workhorse Play',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'quick-slant': {
            title: 'Quick Slant Play - Rooks 8v8 Flag Football',
            tagline: 'Bread & Butter Passing Play',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'deep-post': {
            title: 'Deep Post Play - Rooks 8v8 Flag Football',
            tagline: 'Big Play Special',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'sweep-right': {
            title: 'Sweep Right Play - Rooks 8v8 Flag Football',
            tagline: 'Outside Running Attack',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'pick-play': {
            title: 'Pick Play - Rooks 8v8 Flag Football',
            tagline: 'Coordinated Passing Attack',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        '44-zone': {
            title: '4-4 Zone Defense - Rooks 8v8 Flag Football',
            tagline: 'Base Defensive Scheme',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'goal-line': {
            title: 'Goal Line Defense - Rooks 8v8 Flag Football',
            tagline: 'Short Yardage Stopper',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        },
        'prevent': {
            title: 'Prevent Defense - Rooks 8v8 Flag Football',
            tagline: 'Big Play Prevention',
            logoPath: '../../assets/rooks-logo-v2.svg',
            basePath: '../../'
        }
    };
    
    // Create header HTML
    function createHeader(pageKey) {
        const config = PAGE_CONFIGS[pageKey];
        if (!config) return '';
        
        return `
        <header class="header">
            <div class="container">
                <h1>
                    <img src="${config.logoPath}" alt="Rooks Logo" class="logo">
                    ${config.title}
                </h1>
                <p class="tagline">${config.tagline}</p>
            </div>
        </header>`;
    }
    
    // Create navigation HTML
    function createNavigation(pageKey, activePage) {
        const config = PAGE_CONFIGS[pageKey];
        if (!config) return '';
        
        const basePath = config.basePath;
        
        const navItems = [
            { name: 'Home', href: basePath || '#', key: 'home' },
            { name: 'Offense', href: `${basePath}offense/`, key: 'offense' },
            { name: 'Defense', href: `${basePath}defense/`, key: 'defense' },
            { name: 'Teaching', href: `${basePath}teaching/`, key: 'teaching' },
            { name: 'Practice', href: `${basePath}practice/`, key: 'practice' },
            { name: 'Game Day', href: `${basePath}gameday/`, key: 'gameday' },
            { name: 'Rules', href: `${basePath}rules/`, key: 'rules' },
            { name: 'Print', href: `${basePath}print/`, key: 'print' }
        ];
        
        const navItemsHtml = navItems.map(item => 
            `<li><a href="${item.href}"${activePage === item.key ? ' class="active"' : ''}>${item.name}</a></li>`
        ).join('\n                ');
        
        return `
        <nav class="nav">
            <div class="container">
                <div class="hamburger" id="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <ul id="nav-menu">
                    ${navItemsHtml}
                </ul>
            </div>
            <div class="nav-overlay" id="nav-overlay"></div>
        </nav>`;
    }
    
    // Initialize shared components
    window.RooksSharedComponents = {
        init: function(pageKey, activePage) {
            const headerPlaceholder = document.querySelector('[data-include="header"]');
            const navPlaceholder = document.querySelector('[data-include="navigation"]');
            
            if (headerPlaceholder) {
                headerPlaceholder.outerHTML = createHeader(pageKey);
            }
            
            if (navPlaceholder) {
                navPlaceholder.outerHTML = createNavigation(pageKey, activePage || pageKey);
            }
        }
    };
    
})();