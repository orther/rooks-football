// V2 Navigation Configuration for Tailwind-enhanced site
// This extends the existing navigation system for the v2 directory structure

const V2_PAGE_CONFIGS = {
    'home': {
        title: 'Rooks 2025 v2 - 8v8 Flag Football System',
        tagline: 'Modern Design with Tailwind CSS & Accessible Navigation',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2',
        footerMessage: 'Building confident young athletes with modern web technology!'
    },
    'offense-home': {
        title: 'Offensive System v2',
        tagline: 'Enhanced play design with modern accessibility',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/offense',
        footerMessage: 'Score with style and accessibility!'
    },
    'defense-home': {
        title: 'Defensive System v2', 
        tagline: 'Smart defensive strategies with better UX',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/defense',
        footerMessage: 'Defend with confidence and modern design!'
    },
    'teaching-home': {
        title: 'Teaching Resources v2',
        tagline: 'Progressive coaching with enhanced readability',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/teaching',
        footerMessage: 'Teach effectively with accessible materials!'
    },
    'practice-home': {
        title: 'Practice Planning v2',
        tagline: 'Organized practice sessions with better mobile support',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/practice',
        footerMessage: 'Practice makes perfect with modern tools!'
    },
    'gameday-home': {
        title: 'Game Day Preparation v2',
        tagline: 'Match-ready strategies with responsive design',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/gameday',
        footerMessage: 'Win the day with accessible game planning!'
    },
    'rules-home': {
        title: 'Rules & Regulations v2',
        tagline: 'Clear rules with improved typography',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/rules',
        footerMessage: 'Play fair with clearly presented rules!'
    },
    'print-home': {
        title: 'Print Materials v2',
        tagline: 'Field-ready resources with optimized print layouts',
        logoPath: '../assets/rooks-logo-v2.svg',
        basePath: 'v2/print',
        footerMessage: 'Print perfect materials for the field!'
    }
};

// V2 Navigation Menu Structure with enhanced accessibility
const V2_NAVIGATION_MENU = [
    {
        label: 'Home',
        href: '../index.html',
        id: 'nav-home',
        description: 'Return to v2 homepage'
    },
    {
        label: 'Offense',
        href: 'offense/',
        id: 'nav-offense',
        description: 'Offensive plays and strategies',
        submenu: [
            { label: 'Basic Plays', href: 'offense/basic-plays.html', description: 'Fundamental offensive plays' },
            { label: 'Advanced Plays', href: 'offense/advanced-plays.html', description: 'Complex offensive strategies' },
            { label: 'Red Zone', href: 'offense/red-zone.html', description: 'Scoring zone plays' },
            { label: 'Special Situations', href: 'offense/special-situations.html', description: 'Situational offensive plays' }
        ]
    },
    {
        label: 'Defense',
        href: 'defense/',
        id: 'nav-defense', 
        description: 'Defensive formations and tactics',
        submenu: [
            { label: 'Base Defense', href: 'defense/base-defense.html', description: 'Standard defensive formations' },
            { label: 'Coverage Systems', href: 'defense/coverage-systems.html', description: 'Pass coverage strategies' },
            { label: 'Blitz Packages', href: 'defense/blitz-packages.html', description: 'Aggressive pass rush schemes' },
            { label: 'Goal Line Defense', href: 'defense/goal-line.html', description: 'Short yardage defensive plays' }
        ]
    },
    {
        label: 'Teaching',
        href: 'teaching/',
        id: 'nav-teaching',
        description: 'Coaching and teaching resources',
        submenu: [
            { label: 'Fundamentals', href: 'teaching/fundamentals.html', description: 'Basic football skills' },
            { label: 'Progressions', href: 'teaching/progressions.html', description: 'Skill development progressions' },
            { label: 'Drills', href: 'teaching/drills.html', description: 'Practice drills and exercises' },
            { label: 'Safety', href: 'teaching/safety.html', description: 'Player safety protocols' }
        ]
    },
    {
        label: 'Practice',
        href: 'practice/',
        id: 'nav-practice',
        description: 'Practice planning and organization',
        submenu: [
            { label: 'Practice Plans', href: 'practice/practice-plans.html', description: 'Structured practice sessions' },
            { label: 'Conditioning', href: 'practice/conditioning.html', description: 'Physical conditioning programs' },
            { label: 'Installation', href: 'practice/installation.html', description: 'Teaching new plays and concepts' }
        ]
    },
    {
        label: 'Game Day',
        href: 'gameday/',
        id: 'nav-gameday',
        description: 'Game preparation and strategy',
        submenu: [
            { label: 'Game Planning', href: 'gameday/game-planning.html', description: 'Strategic game preparation' },
            { label: 'Substitutions', href: 'gameday/substitutions.html', description: 'Player rotation strategies' },
            { label: 'Sideline Management', href: 'gameday/sideline-management.html', description: 'Game day coaching' }
        ]
    },
    {
        label: 'Rules',
        href: 'rules/',
        id: 'nav-rules',
        description: 'Official rules and regulations'
    },
    {
        label: 'Print',
        href: 'print/',
        id: 'nav-print',
        description: 'Printable resources and materials',
        submenu: [
            { label: 'Play Cards', href: 'print/play-cards.html', description: 'Printable play reference cards' },
            { label: 'Roster Sheets', href: 'print/roster-sheets.html', description: 'Team roster templates' },
            { label: 'Practice Plans', href: 'print/practice-plans.html', description: 'Printable practice schedules' },
            { label: 'Game Sheets', href: 'print/game-sheets.html', description: 'Game day tracking forms' }
        ]
    }
];

// Enhanced V2 Navigation Generation with improved accessibility
class V2Navigation {
    static generateNavigationHTML(currentPage, pageConfigs = V2_PAGE_CONFIGS) {
        const config = pageConfigs[currentPage] || pageConfigs['home'];
        const basePath = config.basePath || '';
        
        return `
            <nav class="nav" role="navigation" aria-label="Main navigation">
                <div class="container">
                    <!-- Mobile menu button -->
                    <div class="nav-mobile-header md:hidden">
                        <button 
                            id="mobile-menu-button"
                            type="button" 
                            class="nav-mobile-toggle"
                            data-disclosure-button="mobile-navigation-menu"
                            aria-label="Toggle navigation menu"
                        >
                            <span class="sr-only">Open main menu</span>
                            <!-- Hamburger icon -->
                            <svg class="nav-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                            </svg>
                        </button>
                    </div>

                    <!-- Desktop Navigation -->
                    <div class="nav-desktop hidden md:block">
                        <ul class="nav-menu" role="menubar" aria-label="Main menu">
                            ${this.generateDesktopMenuItems(basePath)}
                        </ul>
                    </div>

                    <!-- Mobile Navigation -->
                    <div id="mobile-navigation-menu" class="nav-mobile" role="menu" aria-labelledby="mobile-menu-button" style="display: none;">
                        ${this.generateMobileMenuItems(basePath)}
                    </div>
                </div>
            </nav>
        `;
    }

    static generateDesktopMenuItems(basePath = '') {
        return V2_NAVIGATION_MENU.map(item => {
            if (item.submenu) {
                return `
                    <li class="nav-item nav-item-dropdown" role="none">
                        <button 
                            type="button"
                            class="nav-link nav-dropdown-trigger"
                            role="menuitem"
                            aria-haspopup="true"
                            aria-expanded="false"
                            aria-describedby="${item.id}-desc"
                            data-menu-target="${item.id}-menu"
                        >
                            ${item.label}
                            <svg class="nav-dropdown-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>
                        <div id="${item.id}-desc" class="sr-only">${item.description}</div>
                        
                        <ul 
                            id="${item.id}-menu"
                            class="nav-dropdown-menu" 
                            role="menu"
                            aria-labelledby="${item.id}-trigger"
                            aria-hidden="true"
                        >
                            ${item.submenu.map(subitem => `
                                <li role="none">
                                    <a 
                                        href="${this.resolvePath(subitem.href, basePath)}" 
                                        class="nav-dropdown-link"
                                        role="menuitem"
                                        title="${subitem.description}"
                                    >
                                        ${subitem.label}
                                    </a>
                                </li>
                            `).join('')}
                        </ul>
                    </li>
                `;
            } else {
                return `
                    <li class="nav-item" role="none">
                        <a 
                            href="${this.resolvePath(item.href, basePath)}" 
                            class="nav-link"
                            role="menuitem"
                            title="${item.description}"
                        >
                            ${item.label}
                        </a>
                    </li>
                `;
            }
        }).join('');
    }

    static generateMobileMenuItems(basePath = '') {
        return V2_NAVIGATION_MENU.map(item => {
            if (item.submenu) {
                return `
                    <div class="nav-mobile-section">
                        <button 
                            type="button"
                            class="nav-mobile-trigger"
                            data-disclosure-button="${item.id}-mobile-submenu"
                        >
                            <span>${item.label}</span>
                            <svg class="nav-mobile-icon" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>
                        
                        <div id="${item.id}-mobile-submenu" class="nav-mobile-submenu hidden">
                            ${item.submenu.map(subitem => `
                                <a 
                                    href="${this.resolvePath(subitem.href, basePath)}" 
                                    class="nav-mobile-link"
                                    title="${subitem.description}"
                                >
                                    ${subitem.label}
                                </a>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="nav-mobile-section">
                        <a 
                            href="${this.resolvePath(item.href, basePath)}" 
                            class="nav-mobile-link"
                            title="${item.description}"
                        >
                            ${item.label}
                        </a>
                    </div>
                `;
            }
        }).join('');
    }

    static resolvePath(href, basePath = '') {
        // Handle absolute paths and external links
        if (href.startsWith('http') || href.startsWith('/') || href.startsWith('../')) {
            return href;
        }
        
        // Resolve relative paths based on current basePath
        if (basePath.includes('v2')) {
            // We're in a v2 subdirectory, adjust path accordingly
            const depth = (basePath.match(/\//g) || []).length;
            const prefix = depth > 1 ? '../'.repeat(depth - 1) : '';
            return `${prefix}${href}`;
        }
        
        return href;
    }

    static init() {
        // Initialize after DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.bindEvents());
        } else {
            this.bindEvents();
        }
    }

    static bindEvents() {
        // Initialize Headless-style navigation components
        if (window.RooksAccessibleNav) {
            window.RooksAccessibleNav.init();
        }

        // Custom v2-specific enhancements
        this.enhanceV2Navigation();
    }

    static enhanceV2Navigation() {
        // Add v2-specific navigation enhancements
        const navElement = document.querySelector('nav[role="navigation"]');
        if (navElement) {
            navElement.setAttribute('data-v2-enhanced', 'true');
            
            // Add performance hints for v2 navigation
            const menuLinks = navElement.querySelectorAll('a[href]');
            menuLinks.forEach(link => {
                if (link.href.includes('v2/')) {
                    link.setAttribute('data-prefetch', 'true');
                }
            });
        }
    }
}

// Global access for V2 navigation
if (typeof window !== 'undefined') {
    window.V2Navigation = V2Navigation;
    window.V2_PAGE_CONFIGS = V2_PAGE_CONFIGS;
    window.V2_NAVIGATION_MENU = V2_NAVIGATION_MENU;
    
    // Auto-initialize V2 navigation
    V2Navigation.init();
}