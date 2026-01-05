
const searchData = {
    'index.html': {
        pageTitle: 'Home',
        items: [
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Action' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Action RPG' },
            { type: 'console', title: 'PlayStation 5', link: 'console.html#ps5', category: 'PlayStation' },
            { type: 'console', title: 'Xbox Series X', link: 'console.html#xbox-series-x', category: 'Xbox' },
            { type: 'console', title: 'Nintendo Switch OLED', link: 'console.html#switch-oled', category: 'Nintendo' },
            { type: 'article', title: 'Next-Gen Gaming Guide', link: 'about.html#guide', category: 'Guide' }
        ]
    },
    
    'console.html': {
        pageTitle: 'Consoles',
        items: [
            { type: 'console', title: 'PlayStation 5', link: 'playstation.html#ps5', category: 'PlayStation', brand: 'Sony', price: '$499' },
            { type: 'console', title: 'PS5 Digital Edition', link: 'playstation.html#ps5-digital', category: 'PlayStation', brand: 'Sony', price: '$399' },
            { type: 'console', title: 'Xbox Series X', link: 'xbox.html#xbox-series-x', category: 'Xbox', brand: 'Microsoft', price: '$499' },
            { type: 'console', title: 'Xbox Series S', link: 'xbox.html#xbox-series-s', category: 'Xbox', brand: 'Microsoft', price: '$299' },
            { type: 'console', title: 'Nintendo Switch OLED', link: 'nintendo.html#switch-oled', category: 'Nintendo', brand: 'Nintendo', price: '$349' },
            { type: 'console', title: 'Steam Deck', link: 'pcgaming.html#steam-deck', category: 'PC Gaming', brand: 'Valve', price: '$399' }
        ]
    },
    
    'games.html': {
        pageTitle: 'Games',
        items: [
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Action', platform: 'PS5', price: '$69.99' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Action RPG', platform: 'PS5', price: '$69.99' },
            { type: 'game', title: 'Elden Ring', link: 'games.html#elden-ring', category: 'RPG', platform: 'Multi', price: '$59.99' },
            { type: 'game', title: 'Call of Duty: Modern Warfare 3', link: 'games.html#cod-mw3', category: 'FPS', platform: 'Multi', price: '$69.99' },
            { type: 'game', title: 'Zelda: Tears of the Kingdom', link: 'games.html#zelda-tears', category: 'Adventure', platform: 'Switch', price: '$69.99' },
            { type: 'game', title: 'Forza Horizon 5', link: 'games.html#forza-horizon', category: 'Racing', platform: 'Xbox/PC', price: '$59.99' }
        ]
    },
    
    'playstation.html': {
        pageTitle: 'PlayStation',
        items: [
            { type: 'console', title: 'PlayStation 5', link: 'playstation.html#ps5', category: 'Console', price: '$499' },
            { type: 'console', title: 'PS5 Digital Edition', link: 'playstation.html#ps5-digital', category: 'Console', price: '$399' },
            { type: 'console', title: 'PlayStation 4 Pro', link: 'playstation.html#ps4-pro', category: 'Console', price: '$299' },
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Exclusive', price: '$69.99' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Exclusive', price: '$69.99' },
            { type: 'accessory', title: 'DualSense Controller', link: 'playstation.html#dualsense', category: 'Accessory', price: '$69.99' }
        ]
    },
    
    'xbox.html': {
        pageTitle: 'Xbox',
        items: [
            { type: 'console', title: 'Xbox Series X', link: 'xbox.html#xbox-series-x', category: 'Console', price: '$499' },
            { type: 'console', title: 'Xbox Series S', link: 'xbox.html#xbox-series-s', category: 'Console', price: '$299' },
            { type: 'console', title: 'Xbox One X', link: 'xbox.html#xbox-one-x', category: 'Console', price: '$249' },
            { type: 'game', title: 'Halo Infinite', link: 'games.html#halo-infinite', category: 'Exclusive', price: '$59.99' },
            { type: 'game', title: 'Forza Horizon 5', link: 'games.html#forza-horizon', category: 'Exclusive', price: '$59.99' },
            { type: 'service', title: 'Xbox Game Pass', link: 'xbox.html#game-pass', category: 'Subscription', price: '$9.99/month' }
        ]
    },
    
    'nintendo.html': {
        pageTitle: 'Nintendo',
        items: [
            { type: 'console', title: 'Nintendo Switch OLED', link: 'nintendo.html#switch-oled', category: 'Console', price: '$349' },
            { type: 'console', title: 'Nintendo Switch', link: 'nintendo.html#switch', category: 'Console', price: '$299' },
            { type: 'console', title: 'Switch Lite', link: 'nintendo.html#switch-lite', category: 'Console', price: '$199' },
            { type: 'game', title: 'Zelda: Tears of the Kingdom', link: 'games.html#zelda-tears', category: 'Exclusive', price: '$69.99' },
            { type: 'game', title: 'Super Mario Wonder', link: 'games.html#mario-wonder', category: 'Exclusive', price: '$59.99' },
            { type: 'game', title: 'Animal Crossing', link: 'games.html#animal-crossing', category: 'Exclusive', price: '$59.99' }
        ]
    },
    
    'compare.html': {
        pageTitle: 'Compare',
        items: [
            { type: 'comparison', title: 'PS5 vs Xbox Series X', link: 'compare.html#consoles', category: 'Console Comparison' },
            { type: 'comparison', title: 'Spider-Man 2 vs God of War', link: 'compare.html#games', category: 'Game Comparison' },
            { type: 'comparison', title: 'Switch OLED vs Steam Deck', link: 'compare.html#handhelds', category: 'Handheld Comparison' },
            { type: 'tool', title: 'Price Comparison Tool', link: 'compare.html#price-tool', category: 'Tool' },
            { type: 'tool', title: 'Spec Comparison Tool', link: 'compare.html#spec-tool', category: 'Tool' }
        ]
    },
    
    'about.html': {
        pageTitle: 'About',
        items: [
            { type: 'info', title: 'Company History', link: 'about.html#history', category: 'Information' },
            { type: 'info', title: 'Our Team', link: 'about.html#team', category: 'Information' },
            { type: 'info', title: 'Mission & Vision', link: 'about.html#mission', category: 'Information' },
            { type: 'stat', title: '10 Years Experience', link: 'about.html#stats', category: 'Statistics' },
            { type: 'stat', title: '50,000+ Gamers', link: 'about.html#stats', category: 'Statistics' }
        ]
    },
    
    'contact.html': {
        pageTitle: 'Contact',
        items: [
            { type: 'contact', title: 'Email Support', link: 'contact.html#email', category: 'Contact Method' },
            { type: 'contact', title: 'Phone Number', link: 'contact.html#phone', category: 'Contact Method' },
            { type: 'contact', title: 'Visit Our Office', link: 'contact.html#location', category: 'Contact Method' },
            { type: 'form', title: 'Contact Form', link: 'contact.html#form', category: 'Form' },
            { type: 'social', title: 'Facebook Page', link: 'contact.html#social', category: 'Social Media' },
            { type: 'social', title: 'Instagram Profile', link: 'contact.html#social', category: 'Social Media' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput'); // Fixed ID
    
    // Create Results Container if it doesn't exist
    let searchResultsContainer = document.getElementById('searchResults');
    if (!searchResultsContainer) {
        searchResultsContainer = document.createElement('div');
        searchResultsContainer.id = 'searchResults';
        searchResultsContainer.className = 'search-results-container';
        document.body.appendChild(searchResultsContainer);
    }

    if (searchForm && searchInput) {
        console.log("Search System Initialized");

        // Prevent default form submission
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                performSearch(query);
            }
        });

        // Real-time search
        searchInput.addEventListener('input', function() {
            const query = this.value.trim();
            if (query.length > 1) {
                performSearch(query);
            } else {
                clearSearchResults();
            }
        });

        // Hide results when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container') && !e.target.closest('#searchResults')) {
                clearSearchResults();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey && e.key === 'k') || e.key === '/') {
                e.preventDefault();
                searchInput.focus();
            }
            if (e.key === 'Escape') {
                clearSearchResults();
                searchInput.blur();
            }
        });
    }

    function performSearch(query) {
        // 1. Search in the static data (Global Search)
        const globalResults = searchInGlobalData(query);
        
        // 2. Search in the DOM (Local Page Search - e.g., filtering cards)
        // This is for pages like nintendo.html where we want to filter visible cards
        const localResultsCount = filterLocalPageContent(query);

        // Display Dropdown Results (Global)
        displayGlobalResults(globalResults, query);
    }

    function searchInGlobalData(query) {
        let results = [];
        const lowerQuery = query.toLowerCase();

        // Iterate over all pages in searchData
        Object.keys(searchData).forEach(page => {
            const pageInfo = searchData[page];
            const pageItems = pageInfo.items.filter(item => {
                return (
                    item.title.toLowerCase().includes(lowerQuery) ||
                    item.category.toLowerCase().includes(lowerQuery) ||
                    (item.type && item.type.includes(lowerQuery)) ||
                    (item.brand && item.brand.toLowerCase().includes(lowerQuery))
                );
            });
            
            // Add items with page context
            pageItems.forEach(item => {
                results.push({ ...item, pageTitle: pageInfo.pageTitle });
            });
        });

        return results;
    }

    function filterLocalPageContent(query) {
        let count = 0;
        const lowerQuery = query.toLowerCase();
        
        // Selectors for common card types in this project
        const cardSelectors = ['.game-card', '.nintendo-console-card', '.xbox-console-card', '.ps-console-card'];
        
        cardSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(card => {
                const title = card.querySelector('h5, .card-title')?.textContent.toLowerCase() || "";
                const desc = card.querySelector('p, .card-text')?.textContent.toLowerCase() || "";
                
                if (title.includes(lowerQuery) || desc.includes(lowerQuery)) {
                    card.style.display = ""; // Show
                    card.classList.add('search-highlight');
                    card.style.animation = "pulse 0.5s";
                    count++;
                } else if (query.length > 0) {
                     // Only hide if we have a query. If query is empty, we don't hide (handled by input listener clearing)
                     // But here we are inside performSearch which checks query > 1
                    card.style.display = "none"; // Hide
                    card.classList.remove('search-highlight');
                } else {
                    card.style.display = ""; // Reset
                    card.classList.remove('search-highlight');
                }
            });
        });
        
        return count;
    }

    function displayGlobalResults(results, query) {
        if (!searchResultsContainer) return;

        if (results.length === 0) {
            searchResultsContainer.innerHTML = `
                <div class="no-results">
                    <i class="bi bi-search no-results-icon"></i>
                    <p class="no-results-title">No results found for "${query}"</p>
                </div>
            `;
            searchResultsContainer.style.display = 'block';
            return;
        }

        let html = `
            <div class="search-results-header">
                <h6>Global Results (${results.length})</h6>
            </div>
        `;

        // Limit to top 10 results
        const displayResults = results.slice(0, 10);

        displayResults.forEach(item => {
            html += `
                <a href="${item.link}" class="search-result-item">
                    <div class="search-result-icon">
                        <i class="bi ${getIconForType(item.type)}"></i>
                    </div>
                    <div class="search-result-content">
                        <div class="search-result-title">${highlightText(item.title, query)}</div>
                        <div class="search-result-meta">
                            <span class="search-result-category">${item.category}</span>
                            <span class="search-result-type ${item.type}">${item.pageTitle}</span>
                        </div>
                    </div>
                    <i class="bi bi-chevron-right text-muted"></i>
                </a>
            `;
        });

        if (results.length > 10) {
            html += `
                <div class="text-center p-2">
                    <small class="text-muted">And ${results.length - 10} more...</small>
                </div>
            `;
        }

        searchResultsContainer.innerHTML = html;
        searchResultsContainer.style.display = 'block';
    }

    function clearSearchResults() {
        if (searchResultsContainer) {
            searchResultsContainer.style.display = 'none';
        }
        
        // Reset local filtering
        const cardSelectors = ['.game-card', '.nintendo-console-card', '.xbox-console-card', '.ps-console-card'];
        cardSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(card => {
                card.style.display = "";
                card.classList.remove('search-highlight');
            });
        });
    }

    function getIconForType(type) {
        const types = {
            'game': 'bi-controller',
            'console': 'bi-pc-display',
            'accessory': 'bi-headphones',
            'comparison': 'bi-code-slash',
            'contact': 'bi-person-lines-fill',
            'tool': 'bi-tools'
        };
        return types[type] || 'bi-search';
    }

    function highlightText(text, query) {
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<span class="highlight">$1</span>');
    }
});
