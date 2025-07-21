// Hamburger Menu Functionality
(function() {
    'use strict';
    
    function initializeMobileNav() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navOverlay = document.getElementById('nav-overlay');
        
        // Only initialize if elements exist
        if (!hamburger || !navMenu || !navOverlay) {
            console.warn('Mobile nav elements not found. Hamburger menu will not work.');
            return;
        }
        
        function toggleMenu() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            navOverlay.classList.toggle('active');
            
            // Prevent body scrolling when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        }
        
        function closeMenu() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Toggle menu on hamburger click
        hamburger.addEventListener('click', toggleMenu);
        
        // Close menu on overlay click
        navOverlay.addEventListener('click', closeMenu);
        
        // Handle dropdown toggles on mobile
        navMenu.addEventListener('click', function(e) {
            if (e.target.classList.contains('dropdown-toggle')) {
                e.preventDefault();
                const dropdown = e.target.closest('.dropdown');
                dropdown.classList.toggle('mobile-open');
            } else if (e.target.tagName === 'A' && !e.target.classList.contains('dropdown-toggle')) {
                closeMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
        
        // Close menu on window resize if screen becomes larger
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });
        
        console.log('Mobile navigation initialized successfully');
    }
    
    function initializeDesktopNav() {
        // Handle desktop navigation section switching
        document.addEventListener('click', function(e) {
            if (e.target.hasAttribute('data-section')) {
                e.preventDefault();
                
                const targetSection = e.target.getAttribute('data-section');
                
                // Update active states on main nav
                document.querySelectorAll('.nav-main a').forEach(link => {
                    link.classList.remove('active');
                });
                e.target.classList.add('active');
                
                // Show corresponding sub nav section
                document.querySelectorAll('.nav-section').forEach(section => {
                    section.classList.remove('active');
                });
                
                const targetNavSection = document.querySelector(`.nav-section[data-section="${targetSection}"]`);
                if (targetNavSection) {
                    targetNavSection.classList.add('active');
                }
            }
        });
        
        console.log('Desktop navigation initialized successfully');
    }
    
    // Expose the initialization functions globally
    window.RooksMobileNav = {
        init: initializeMobileNav
    };
    
    window.RooksDesktopNav = {
        init: initializeDesktopNav
    };
    
    // Also initialize on DOMContentLoaded as fallback
    document.addEventListener('DOMContentLoaded', function() {
        initializeMobileNav();
        initializeDesktopNav();
    });
    
})();