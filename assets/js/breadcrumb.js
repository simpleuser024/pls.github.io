// assets/js/advanced-breadcrumb.js
document.addEventListener('DOMContentLoaded', function() {
    class AdvancedBreadcrumb {
        constructor() {
            this.currentPage = window.location.pathname.split('/').pop();
            this.pageTitle = document.title;
            this.history = this.getNavigationHistory();
            this.hierarchy = this.getPageHierarchy();
            this.init();
        }
        
        init() {
            this.createBreadcrumb();
            this.trackNavigation();
            this.addBreadcrumbEvents();
        }
        
        getPageHierarchy() {
            return {
                'index.html': { 
                    name: 'Home', 
                    parent: null, 
                    icon: 'bi-house',
                    category: 'main'
                },
                'console.html': { 
                    name: 'All Consoles', 
                    parent: 'index.html', 
                    icon: 'bi-controller',
                    category: 'consoles'
                },
                'playstation.html': { 
                    name: 'PlayStation', 
                    parent: 'console.html', 
                    icon: 'bi-playstation',
                    category: 'consoles'
                },
                'xbox.html': { 
                    name: 'Xbox', 
                    parent: 'console.html', 
                    icon: 'bi-xbox',
                    category: 'consoles'
                },
                'nintendo.html': { 
                    name: 'Nintendo', 
                    parent: 'console.html', 
                    icon: 'bi-nintendo-switch',
                    category: 'consoles'
                },
                'pcgaming.html': { 
                    name: 'PC Gaming', 
                    parent: 'console.html', 
                    icon: 'bi-pc-display',
                    category: 'consoles'
                },
                'games.html': { 
                    name: 'Games Library', 
                    parent: 'index.html', 
                    icon: 'bi-joystick',
                    category: 'games'
                },
                'about.html': { 
                    name: 'About Us', 
                    parent: 'index.html', 
                    icon: 'bi-info-circle',
                    category: 'info'
                },
                'compare.html': { 
                    name: 'Compare', 
                    parent: 'index.html', 
                    icon: 'bi-bar-chart',
                    category: 'tools'
                },
                'contact.html': { 
                    name: 'Contact', 
                    parent: 'index.html', 
                    icon: 'bi-envelope',
                    category: 'info'
                },
                'login.html': { 
                    name: 'Login', 
                    parent: 'index.html', 
                    icon: 'bi-box-arrow-in-right',
                    category: 'account'
                },
                'signup.html': { 
                    name: 'Sign Up', 
                    parent: 'index.html', 
                    icon: 'bi-person-plus',
                    category: 'account'
                }
            };
        }
        
        getNavigationHistory() {
            try {
                return JSON.parse(sessionStorage.getItem('navHistory')) || [];
            } catch {
                return [];
            }
        }
        
        createBreadcrumb() {
            const breadcrumbContainer = document.querySelector('.breadcrumb');
            if (!breadcrumbContainer) return;
            
            const trail = this.getBreadcrumbTrail();
            breadcrumbContainer.innerHTML = '';
            
            trail.forEach((item, index) => {
                const li = this.createBreadcrumbItem(item, index, trail.length);
                breadcrumbContainer.appendChild(li);
            });
            
            this.addBreadcrumbSchema(trail);
            this.updateNavigationHistory(trail);
        }
        
        createBreadcrumbItem(item, index, total) {
            const li = document.createElement('li');
            li.className = 'breadcrumb-item';
            
            if (index === total - 1) {
                li.classList.add('active');
                li.setAttribute('aria-current', 'page');
                
                const span = document.createElement('span');
                span.className = 'current-page';
                
                if (item.icon) {
                    const icon = document.createElement('i');
                    icon.className = `bi ${item.icon} breadcrumb-icon`;
                    span.appendChild(icon);
                }
                
                span.appendChild(document.createTextNode(` ${item.name}`));
                li.appendChild(span);
            } else {
                const a = document.createElement('a');
                a.href = item.url;
                a.className = 'breadcrumb-link';
                
                if (item.icon) {
                    const icon = document.createElement('i');
                    icon.className = `bi ${item.icon} breadcrumb-icon`;
                    a.appendChild(icon);
                }
                
                a.appendChild(document.createTextNode(` ${item.name}`));
                li.appendChild(a);
            }
            
            return li;
        }
        
        getBreadcrumbTrail() {
            const trail = [];
            let current = this.currentPage;
            
            // Build hierarchy trail
            while (current && this.hierarchy[current]) {
                trail.unshift({
                    ...this.hierarchy[current],
                    url: current
                });
                current = this.hierarchy[current].parent;
            }
            
            // If page not in hierarchy
            if (trail.length === 0) {
                const pageName = this.getPageName();
                trail.push({
                    name: pageName,
                    url: this.currentPage,
                    icon: 'bi-file-earmark'
                });
                
                trail.unshift({
                    name: 'Home',
                    url: 'index.html',
                    icon: 'bi-house'
                });
            }
            
            return trail;
        }
        
        getPageName() {
            if (this.hierarchy[this.currentPage]) {
                return this.hierarchy[this.currentPage].name;
            }
            
            // Extract from title
            const titleParts = this.pageTitle.split('|');
            if (titleParts.length > 0) {
                return titleParts[0].trim();
            }
            
            // Extract from filename
            return this.currentPage
                .replace('.html', '')
                .replace(/-/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase());
        }
        
        addBreadcrumbSchema(trail) {
            // Remove existing schema
            const existing = document.querySelector('script[data-breadcrumb-schema]');
            if (existing) existing.remove();
            
            const schema = {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": trail.map((item, index) => ({
                    "@type": "ListItem",
                    "position": index + 1,
                    "name": item.name,
                    "item": `${window.location.origin}/${item.url}`
                }))
            };
            
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.setAttribute('data-breadcrumb-schema', 'true');
            script.textContent = JSON.stringify(schema);
            document.head.appendChild(script);
        }
        
        updateNavigationHistory(trail) {
            const currentPage = trail[trail.length - 1];
            const historyItem = {
                ...currentPage,
                fullUrl: window.location.href,
                timestamp: Date.now(),
                trail: trail.map(t => ({ name: t.name, url: t.url }))
            };
            
            // Check if already in history
            const existingIndex = this.history.findIndex(
                item => item.url === currentPage.url
            );
            
            if (existingIndex !== -1) {
                this.history.splice(existingIndex, 1);
            }
            
            this.history.push(historyItem);
            
            // Keep only last 15 items
            if (this.history.length > 15) {
                this.history.shift();
            }
            
            try {
                sessionStorage.setItem('navHistory', JSON.stringify(this.history));
            } catch (e) {
                console.warn('Could not save navigation history:', e);
            }
        }
        
        trackNavigation() {
            // Track clicks on breadcrumb links
            document.addEventListener('click', (e) => {
                const breadcrumbLink = e.target.closest('.breadcrumb-link');
                if (breadcrumbLink) {
                    this.trackBreadcrumbClick(breadcrumbLink.href);
                }
            });
            
            // Track browser navigation
            window.addEventListener('popstate', () => {
                setTimeout(() => this.createBreadcrumb(), 100);
            });
        }
        
        trackBreadcrumbClick(url) {
            console.log('Breadcrumb navigation to:', url);
            // You can add analytics tracking here
        }
        
        addBreadcrumbEvents() {
            // Add hover effects
            const breadcrumb = document.querySelector('.breadcrumb');
            if (breadcrumb) {
                breadcrumb.addEventListener('mouseover', (e) => {
                    const item = e.target.closest('.breadcrumb-item:not(.active)');
                    if (item) {
                        item.classList.add('hover');
                    }
                });
                
                breadcrumb.addEventListener('mouseout', (e) => {
                    const item = e.target.closest('.breadcrumb-item');
                    if (item) {
                        item.classList.remove('hover');
                    }
                });
            }
        }
        
        // Utility method to get full breadcrumb trail as text
        getBreadcrumbText() {
            const trail = this.getBreadcrumbTrail();
            return trail.map(item => item.name).join(' > ');
        }
        
        // Method to show breadcrumb history (for debugging)
        showHistory() {
            console.log('Navigation History:', this.history);
            console.log('Current Breadcrumb:', this.getBreadcrumbText());
        }
    }
    
    // Initialize advanced breadcrumb
    window.breadcrumb = new AdvancedBreadcrumb();
});
