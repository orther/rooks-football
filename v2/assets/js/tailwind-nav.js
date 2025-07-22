/**
 * Modern Navigation System with Tailwind CSS and Accessibility
 * Integrates with existing shared-header.js while adding modern patterns
 */

(function() {
    'use strict';
    
    /**
     * Creates accessible navigation HTML with Tailwind styling
     */
    function createAccessibleNavigation(activePage, PAGE_CONFIGS) {
        // Get current page config
        const config = PAGE_CONFIGS[activePage] || PAGE_CONFIGS['home'];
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
                    { name: '3-Step Drop', href: `${basePath}teaching/3-step-drop.html`, key: 'three-step-drop' },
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
        
        // Determine active section
        let activeSection = 'home';
        for (const [sectionKey, section] of Object.entries(navSections)) {
            if (section.key === activePage || (section.items && section.items.some(item => item.key === activePage))) {
                activeSection = sectionKey;
                break;
            }
        }
        
        // Generate desktop navigation with accessible Menu components
        const desktopNavItems = Object.values(navSections).map(section => {
            const isActive = activeSection === section.key;
            const itemCount = section.items ? section.items.length : '';
            
            if (section.items) {
                const menuId = `menu-${section.key}`;
                const subItems = section.items.map(item => 
                    `<a href="${item.href}" role="menuitem" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900 transition-colors duration-150 ${activePage === item.key ? 'bg-primary-50 text-primary-700 font-medium' : ''}">${item.name}</a>`
                ).join('');
                
                return `
                    <div class="relative">
                        <button 
                            data-menu-button="${menuId}"
                            class="flex items-center px-3 py-2 text-sm font-medium text-white rounded-md hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-75 transition-colors duration-200 ${isActive ? 'bg-secondary-700' : ''}"
                            aria-haspopup="true"
                        >
                            ${section.name}
                            <span class="ml-1 text-xs text-secondary-200">(${itemCount})</span>
                            <svg class="ml-1 h-4 w-4 text-secondary-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
                            </svg>
                        </button>
                        <div 
                            id="${menuId}"
                            class="absolute z-50 left-0 mt-2 w-56 origin-top-left bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg opacity-0 scale-95 transform transition-all duration-150 ease-out"
                            role="menu"
                            style="display: none;"
                        >
                            <div class="py-1">
                                ${subItems}
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <a href="${section.href}" class="px-3 py-2 text-sm font-medium text-white rounded-md hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-75 transition-colors duration-200 ${isActive ? 'bg-secondary-700' : ''}">${section.name}</a>
                `;
            }
        }).join('');
        
        // Generate mobile navigation with accessible Disclosure components
        const mobileNavItems = Object.values(navSections).map(section => {
            const isActive = activeSection === section.key;
            
            if (section.items) {
                const disclosureId = `mobile-disclosure-${section.key}`;
                const subItems = section.items.map(item => 
                    `<a href="${item.href}" class="block pl-8 pr-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150 ${activePage === item.key ? 'bg-primary-50 text-primary-700 font-medium border-r-2 border-primary-500' : ''}">${item.name}</a>`
                ).join('');
                
                return `
                    <div class="border-b border-gray-200">
                        <button 
                            data-disclosure-button="${disclosureId}"
                            class="flex items-center justify-between w-full px-4 py-3 text-left text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:bg-gray-50 transition-colors duration-150 ${isActive ? 'bg-gray-50 text-gray-900' : ''}"
                        >
                            <span>${section.name}</span>
                            <svg class="h-5 w-5 text-gray-400 transform transition-transform duration-150" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                            </svg>
                        </button>
                        <div 
                            id="${disclosureId}"
                            class="bg-gray-50 opacity-0 -translate-y-1 transform transition-all duration-150 ease-out"
                            style="display: none;"
                        >
                            ${subItems}
                        </div>
                    </div>
                `;
            } else {
                return `
                    <a href="${section.href}" class="block px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150 ${isActive ? 'bg-gray-50 text-gray-900' : ''}">${section.name}</a>
                `;
            }
        }).join('');
        
        return `
        <nav class="nav">
            <div class="container">
                <!-- Desktop Navigation -->
                <div class="hidden md:flex md:items-center md:justify-center md:space-x-4 py-4">
                    ${desktopNavItems}
                </div>
                
                <!-- Mobile Navigation Button -->
                <div class="md:hidden flex items-center justify-between py-4">
                    <span class="text-white text-lg font-medium">Menu</span>
                    <button 
                        id="mobile-nav-button"
                        data-disclosure-button="mobile-nav-panel"
                        class="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors duration-200"
                        aria-label="Toggle main menu"
                    >
                        <svg class="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
                
                <!-- Mobile Navigation Panel -->
                <div 
                    id="mobile-nav-panel"
                    class="md:hidden bg-white border-t border-gray-200 opacity-0 -translate-y-1 transform transition-all duration-150 ease-out"
                    style="display: none;"
                >
                    ${mobileNavItems}
                </div>
            </div>
        </nav>`;
    }
    
    // Export for integration with shared-header.js
    window.RooksTailwindNav = {
        createAccessibleNavigation
    };
    
})();