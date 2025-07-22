/**
 * Headless UI-inspired Navigation Components for Vanilla JS
 * Implements Menu and Disclosure patterns with full accessibility support
 */

(function() {
    'use strict';
    
    // Menu Component (Desktop Dropdowns)
    class AccessibleMenu {
        constructor(buttonElement, menuElement, options = {}) {
            this.button = buttonElement;
            this.menu = menuElement;
            this.menuItems = menuElement.querySelectorAll('[role="menuitem"]');
            this.options = {
                closeOnItemClick: true,
                autoClose: true,
                ...options
            };
            
            this.isOpen = false;
            this.focusedIndex = -1;
            
            this.init();
        }
        
        init() {
            // Set up ARIA attributes
            this.button.setAttribute('aria-haspopup', 'true');
            this.button.setAttribute('aria-expanded', 'false');
            this.button.setAttribute('id', this.button.id || this.generateId('menu-button'));
            
            this.menu.setAttribute('role', 'menu');
            this.menu.setAttribute('aria-labelledby', this.button.id);
            this.menu.style.display = 'none';
            
            // Set up menu items
            this.menuItems.forEach((item, index) => {
                item.setAttribute('role', 'menuitem');
                item.setAttribute('tabindex', '-1');
                item.dataset.menuIndex = index;
            });
            
            // Event listeners
            this.button.addEventListener('click', (e) => this.handleButtonClick(e));
            this.button.addEventListener('keydown', (e) => this.handleButtonKeydown(e));
            this.menu.addEventListener('keydown', (e) => this.handleMenuKeydown(e));
            this.menu.addEventListener('click', (e) => this.handleMenuClick(e));
            
            // Auto close on outside click
            if (this.options.autoClose) {
                document.addEventListener('click', (e) => this.handleOutsideClick(e));
                document.addEventListener('keydown', (e) => this.handleEscapeKey(e));
            }
        }
        
        generateId(prefix) {
            return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
        }
        
        handleButtonClick(e) {
            e.preventDefault();
            e.stopPropagation();
            this.toggle();
        }
        
        handleButtonKeydown(e) {
            switch (e.key) {
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    this.open();
                    this.focusFirstItem();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.open();
                    this.focusFirstItem();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.open();
                    this.focusLastItem();
                    break;
            }
        }
        
        handleMenuKeydown(e) {
            switch (e.key) {
                case 'Escape':
                    e.preventDefault();
                    this.close();
                    this.button.focus();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.focusNextItem();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.focusPreviousItem();
                    break;
                case 'Home':
                case 'PageUp':
                    e.preventDefault();
                    this.focusFirstItem();
                    break;
                case 'End':
                case 'PageDown':
                    e.preventDefault();
                    this.focusLastItem();
                    break;
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    this.activateItem(e.target);
                    break;
                default:
                    // Letter keys for type-ahead
                    if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
                        this.handleTypeAhead(e.key.toLowerCase());
                    }
                    break;
            }
        }
        
        handleMenuClick(e) {
            const menuItem = e.target.closest('[role="menuitem"]');
            if (menuItem) {
                this.activateItem(menuItem);
            }
        }
        
        handleOutsideClick(e) {
            if (this.isOpen && !this.button.contains(e.target) && !this.menu.contains(e.target)) {
                this.close();
            }
        }
        
        handleEscapeKey(e) {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
                this.button.focus();
            }
        }
        
        toggle() {
            this.isOpen ? this.close() : this.open();
        }
        
        open() {
            this.isOpen = true;
            this.button.setAttribute('aria-expanded', 'true');
            this.menu.style.display = '';
            this.menu.classList.remove('opacity-0', 'scale-95');
            this.menu.classList.add('opacity-100', 'scale-100');
        }
        
        close() {
            this.isOpen = false;
            this.button.setAttribute('aria-expanded', 'false');
            this.menu.classList.remove('opacity-100', 'scale-100');
            this.menu.classList.add('opacity-0', 'scale-95');
            
            // Hide after animation
            setTimeout(() => {
                if (!this.isOpen) {
                    this.menu.style.display = 'none';
                }
            }, 150);
            
            this.focusedIndex = -1;
        }
        
        focusFirstItem() {
            this.focusedIndex = 0;
            this.updateFocus();
        }
        
        focusLastItem() {
            this.focusedIndex = this.menuItems.length - 1;
            this.updateFocus();
        }
        
        focusNextItem() {
            this.focusedIndex = (this.focusedIndex + 1) % this.menuItems.length;
            this.updateFocus();
        }
        
        focusPreviousItem() {
            this.focusedIndex = this.focusedIndex <= 0 ? this.menuItems.length - 1 : this.focusedIndex - 1;
            this.updateFocus();
        }
        
        updateFocus() {
            this.menuItems.forEach(item => item.classList.remove('bg-gray-100'));
            if (this.focusedIndex >= 0 && this.focusedIndex < this.menuItems.length) {
                const focusedItem = this.menuItems[this.focusedIndex];
                focusedItem.focus();
                focusedItem.classList.add('bg-gray-100');
            }
        }
        
        activateItem(item) {
            // Trigger click on the item
            if (item.tagName === 'A') {
                if (this.options.closeOnItemClick) {
                    this.close();
                }
                // Let the browser handle the navigation
                return;
            }
            
            // Dispatch custom event for non-link items
            item.dispatchEvent(new CustomEvent('menuitemactivate', {
                bubbles: true,
                detail: { menuItem: item }
            }));
            
            if (this.options.closeOnItemClick) {
                this.close();
            }
        }
        
        handleTypeAhead(key) {
            const matchingItems = Array.from(this.menuItems).filter(item => 
                item.textContent.trim().toLowerCase().startsWith(key)
            );
            
            if (matchingItems.length > 0) {
                const currentMatch = matchingItems.find(item => 
                    item.dataset.menuIndex > this.focusedIndex
                );
                const targetItem = currentMatch || matchingItems[0];
                this.focusedIndex = parseInt(targetItem.dataset.menuIndex);
                this.updateFocus();
            }
        }
    }
    
    // Disclosure Component (Mobile Accordion)
    class AccessibleDisclosure {
        constructor(buttonElement, panelElement, options = {}) {
            this.button = buttonElement;
            this.panel = panelElement;
            this.options = {
                initiallyOpen: false,
                ...options
            };
            
            this.isOpen = this.options.initiallyOpen;
            
            this.init();
        }
        
        init() {
            // Set up ARIA attributes
            this.button.setAttribute('aria-expanded', this.isOpen.toString());
            this.button.setAttribute('id', this.button.id || this.generateId('disclosure-button'));
            this.button.setAttribute('aria-controls', this.panel.id || this.generateId('disclosure-panel'));
            
            if (!this.panel.id) {
                this.panel.id = this.button.getAttribute('aria-controls');
            }
            
            // Initial state
            this.updateState();
            
            // Event listeners
            this.button.addEventListener('click', (e) => this.handleButtonClick(e));
            this.button.addEventListener('keydown', (e) => this.handleButtonKeydown(e));
        }
        
        generateId(prefix) {
            return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
        }
        
        handleButtonClick(e) {
            e.preventDefault();
            e.stopPropagation();
            this.toggle();
        }
        
        handleButtonKeydown(e) {
            switch (e.key) {
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    this.toggle();
                    break;
            }
        }
        
        toggle() {
            this.isOpen = !this.isOpen;
            this.updateState();
            
            // Dispatch custom event
            this.button.dispatchEvent(new CustomEvent('disclosuretoggle', {
                bubbles: true,
                detail: { isOpen: this.isOpen, disclosure: this }
            }));
        }
        
        open() {
            if (!this.isOpen) {
                this.isOpen = true;
                this.updateState();
            }
        }
        
        close() {
            if (this.isOpen) {
                this.isOpen = false;
                this.updateState();
            }
        }
        
        updateState() {
            this.button.setAttribute('aria-expanded', this.isOpen.toString());
            
            if (this.isOpen) {
                this.panel.style.display = '';
                this.panel.classList.remove('opacity-0', '-translate-y-1');
                this.panel.classList.add('opacity-100', 'translate-y-0');
            } else {
                this.panel.classList.remove('opacity-100', 'translate-y-0');
                this.panel.classList.add('opacity-0', '-translate-y-1');
                
                // Hide after animation
                setTimeout(() => {
                    if (!this.isOpen) {
                        this.panel.style.display = 'none';
                    }
                }, 150);
            }
        }
    }
    
    // Auto-initialization
    function initializeAccessibleNavigation() {
        // Initialize Menu components
        document.querySelectorAll('[data-menu-button]').forEach(button => {
            const menuId = button.getAttribute('data-menu-button');
            const menu = document.getElementById(menuId);
            if (menu) {
                new AccessibleMenu(button, menu);
            }
        });
        
        // Initialize Disclosure components
        document.querySelectorAll('[data-disclosure-button]').forEach(button => {
            const panelId = button.getAttribute('data-disclosure-button');
            const panel = document.getElementById(panelId);
            if (panel) {
                new AccessibleDisclosure(button, panel);
            }
        });
    }
    
    // Expose classes and initialization function
    window.RooksAccessibleNav = {
        Menu: AccessibleMenu,
        Disclosure: AccessibleDisclosure,
        init: initializeAccessibleNavigation
    };
    
    // Auto-initialize on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAccessibleNavigation);
    } else {
        initializeAccessibleNavigation();
    }
    
})();