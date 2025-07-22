/**
 * Bun-inspired Documentation Navigation
 * Unified navigation system with sidebar, table of contents, and responsive behavior
 */

class DocsNavigation {
  constructor() {
    this.sidebar = null;
    this.overlay = null;
    this.toggleButton = null;
    this.closeButton = null;
    this.isOpen = false;
    this.currentPath = window.location.pathname;
    
    this.init();
  }

  init() {
    this.createNavigationStructure();
    this.bindEvents();
    this.generateTableOfContents();
    this.highlightCurrentPage();
    this.setupScrollSpy();
  }

  createNavigationStructure() {
    // Navigation data structure
    this.navStructure = [
      {
        title: 'Getting Started',
        items: [
          { name: 'Home', path: '/v2/', icon: '🏠' },
          { name: 'Quick Start', path: '/v2/#quick-start', icon: '⚡' }
        ]
      },
      {
        title: 'Offense',
        items: [
          { name: 'Overview', path: '/v2/offense/', icon: '🏈' },
          { name: 'Basic Plays', path: '/v2/offense/basic-plays.html', icon: '📈' },
          { name: 'Advanced Plays', path: '/v2/offense/advanced-plays.html', icon: '⚡' },
          { name: 'Red Zone', path: '/v2/offense/red-zone.html', icon: '🎯' },
          { name: 'Special Situations', path: '/v2/offense/special-situations.html', icon: '⏰' }
        ]
      },
      {
        title: 'Defense',
        items: [
          { name: 'Overview', path: '/v2/defense/', icon: '🛡️' },
          { name: 'Base Defense', path: '/v2/defense/base-defense.html', icon: '🏗️' },
          { name: 'Coverage Systems', path: '/v2/defense/coverage-systems.html', icon: '🎯' },
          { name: 'Blitz Packages', path: '/v2/defense/blitz-packages.html', icon: '⚡' },
          { name: 'Goal Line Defense', path: '/v2/defense/goal-line.html', icon: '🚫' }
        ]
      },
      {
        title: 'Teaching',
        items: [
          { name: 'Overview', path: '/v2/teaching/', icon: '📚' },
          { name: 'Fundamentals', path: '/v2/teaching/fundamentals.html', icon: '🔧' },
          { name: 'Progressions', path: '/v2/teaching/progressions.html', icon: '📊' },
          { name: 'Drills', path: '/v2/teaching/drills.html', icon: '🎯' },
          { name: 'Safety', path: '/v2/teaching/safety.html', icon: '🦺' }
        ]
      },
      {
        title: 'Practice',
        items: [
          { name: 'Overview', path: '/v2/practice/', icon: '📅' },
          { name: 'Practice Plans', path: '/v2/practice/practice-plans.html', icon: '📋' },
          { name: 'Conditioning', path: '/v2/practice/conditioning.html', icon: '💪' },
          { name: 'Installation', path: '/v2/practice/installation.html', icon: '🔧' }
        ]
      },
      {
        title: 'Game Day',
        items: [
          { name: 'Overview', path: '/v2/gameday/', icon: '🏆' },
          { name: 'Game Planning', path: '/v2/gameday/game-planning.html', icon: '📋' },
          { name: 'Substitutions', path: '/v2/gameday/substitutions.html', icon: '🔄' },
          { name: 'Sideline Management', path: '/v2/gameday/sideline-management.html', icon: '👥' }
        ]
      },
      {
        title: 'Resources',
        items: [
          { name: 'Rules', path: '/v2/rules/', icon: '📜' },
          { name: 'Print Materials', path: '/v2/print/', icon: '🖨️' }
        ]
      }
    ];
  }

  generateNavigation() {
    const sidebarHTML = `
      <div class="docs-sidebar" id="docs-sidebar">
        <div class="docs-sidebar-header">
          <div class="docs-logo">
            <img src="../assets/rooks-logo-v2.svg" alt="Rooks Logo" class="h-8 w-auto">
            <span class="docs-logo-text">Rooks Football 2005</span>
          </div>
          <button class="docs-mobile-close" id="docs-close" aria-label="Close navigation">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <nav class="docs-nav" role="navigation" aria-label="Documentation navigation">
          ${this.generateNavigationSections()}
        </nav>
      </div>
      
      <div class="docs-sidebar-overlay" id="docs-overlay" aria-hidden="true"></div>
    `;

    const mobileHeaderHTML = `
      <div class="docs-mobile-header">
        <button class="docs-mobile-toggle" id="docs-toggle" aria-label="Open navigation menu">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span class="docs-mobile-title">Rooks Football 2005</span>
      </div>
    `;

    return { sidebarHTML, mobileHeaderHTML };
  }

  generateNavigationSections() {
    return this.navStructure.map(section => `
      <div class="docs-nav-section">
        <h3 class="docs-nav-title">${section.title}</h3>
        <ul class="docs-nav-list" role="list">
          ${section.items.map(item => `
            <li class="docs-nav-item" role="listitem">
              <a href="${item.path}" class="docs-nav-link${this.isCurrentPage(item.path) ? ' active' : ''}" 
                 role="menuitem" aria-label="${item.name}">
                <span class="docs-nav-icon" aria-hidden="true">${item.icon}</span>
                ${item.name}
              </a>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  isCurrentPage(path) {
    // Handle root path
    if (path === '/v2/' && (this.currentPath === '/v2/' || this.currentPath === '/')) {
      return true;
    }
    
    // Handle hash links on current page
    if (path.includes('#') && path.split('#')[0] === this.currentPath) {
      return true;
    }
    
    // Exact path match
    return this.currentPath === path || this.currentPath.endsWith(path);
  }

  bindEvents() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
    } else {
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    // Mobile toggle
    this.toggleButton = document.getElementById('docs-toggle');
    this.closeButton = document.getElementById('docs-close');
    this.sidebar = document.getElementById('docs-sidebar');
    this.overlay = document.getElementById('docs-overlay');

    if (this.toggleButton) {
      this.toggleButton.addEventListener('click', () => this.toggleSidebar());
    }

    if (this.closeButton) {
      this.closeButton.addEventListener('click', () => this.closeSidebar());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.closeSidebar());
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeSidebar();
      }
    });

    // Close sidebar on navigation (mobile)
    document.addEventListener('click', (e) => {
      if (e.target.matches('.docs-nav-link') && window.innerWidth < 1024) {
        this.closeSidebar();
      }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        this.closeSidebar();
      }
    });
  }

  toggleSidebar() {
    if (this.isOpen) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  openSidebar() {
    this.isOpen = true;
    
    if (this.sidebar) {
      this.sidebar.classList.add('open');
    }
    
    if (this.overlay) {
      this.overlay.classList.add('active');
    }
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    // Focus management
    if (this.sidebar) {
      const firstLink = this.sidebar.querySelector('.docs-nav-link');
      if (firstLink) {
        firstLink.focus();
      }
    }
  }

  closeSidebar() {
    this.isOpen = false;
    
    if (this.sidebar) {
      this.sidebar.classList.remove('open');
    }
    
    if (this.overlay) {
      this.overlay.classList.remove('active');
    }
    
    // Restore body scrolling
    document.body.style.overflow = '';
    
    // Return focus to toggle button
    if (this.toggleButton) {
      this.toggleButton.focus();
    }
  }

  generateTableOfContents() {
    const tocContainer = document.querySelector('.docs-toc');
    if (!tocContainer) return;

    const headings = document.querySelectorAll('.docs-content h2, .docs-content h3');
    if (headings.length === 0) return;

    const tocHTML = `
      <div class="docs-toc-title">On this page</div>
      <ul class="docs-toc-list" role="list">
        ${Array.from(headings).map(heading => {
          const id = heading.id || this.createHeadingId(heading.textContent);
          heading.id = id;
          
          return `
            <li role="listitem">
              <a href="#${id}" class="docs-toc-link" data-heading-id="${id}">
                ${heading.textContent}
              </a>
            </li>
          `;
        }).join('')}
      </ul>
    `;

    tocContainer.innerHTML = tocHTML;
  }

  createHeadingId(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  highlightCurrentPage() {
    const currentLinks = document.querySelectorAll('.docs-nav-link.active');
    currentLinks.forEach(link => {
      link.setAttribute('aria-current', 'page');
    });
  }

  setupScrollSpy() {
    const tocLinks = document.querySelectorAll('.docs-toc-link');
    if (tocLinks.length === 0) return;

    const headings = Array.from(document.querySelectorAll('.docs-content h2, .docs-content h3'));
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        const tocLink = document.querySelector(`[data-heading-id="${id}"]`);
        
        if (entry.isIntersecting) {
          // Remove active from all links
          tocLinks.forEach(link => link.classList.remove('active'));
          // Add active to current link
          if (tocLink) {
            tocLink.classList.add('active');
          }
        }
      });
    }, {
      rootMargin: '-20% 0px -35% 0px'
    });

    headings.forEach(heading => {
      observer.observe(heading);
    });
  }

  // Static method to inject navigation into page
  static injectIntoPage() {
    const nav = new DocsNavigation();
    const { sidebarHTML, mobileHeaderHTML } = nav.generateNavigation();
    
    // Find injection points
    const sidebarPlaceholder = document.getElementById('docs-sidebar-placeholder');
    const headerPlaceholder = document.getElementById('docs-header-placeholder');
    
    if (sidebarPlaceholder) {
      sidebarPlaceholder.innerHTML = sidebarHTML;
    }
    
    if (headerPlaceholder) {
      headerPlaceholder.innerHTML = mobileHeaderHTML;
    }
    
    // Setup after injection
    setTimeout(() => {
      nav.bindEvents();
      nav.generateTableOfContents();
      nav.highlightCurrentPage();
      nav.setupScrollSpy();
    }, 100);
    
    return nav;
  }
}

// Auto-initialize when DOM is ready
if (typeof window !== 'undefined') {
  window.DocsNavigation = DocsNavigation;
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => DocsNavigation.injectIntoPage());
  } else {
    DocsNavigation.injectIntoPage();
  }
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DocsNavigation;
}