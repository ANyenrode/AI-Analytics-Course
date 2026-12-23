// Main JavaScript file for the AI and Analytics course

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const sidebar = document.getElementById('sidebar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }
    
    function toggleSidebar() {
        sidebar.classList.toggle('active');
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('active') && 
            !sidebar.contains(event.target) && 
            event.target !== mobileMenuToggle) {
            sidebar.classList.remove('active');
        }
    });
    
    // Highlight active navigation item
    highlightCurrentNavItem();
    
    // Initialize page-specific functionality
    initPageSpecific();
});

// Set the active navigation item based on current page
function highlightCurrentNavItem() {
    const currentPath = window.location.pathname;
    const currentSearch = window.location.search;
    
    let activeLink = null;
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.course-navigation a');
    
    // Remove active class from all links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Set active class based on current URL
    if (currentPath.includes('section.html')) {
        const sectionId = new URLSearchParams(currentSearch).get('id');
        if (sectionId) {
            activeLink = document.getElementById(`nav-${sectionId}`);
        }
    } else if (currentPath.includes('glossary.html')) {
        activeLink = document.querySelector('.course-navigation a[href="glossary.html"]');
    } else if (currentPath.includes('index.html') || currentPath.endsWith('/')) {
        activeLink = document.querySelector('.course-navigation a[href="index.html"]');
    }
    
    // Add active class to the current page's link
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Initialize page-specific JavaScript based on current page
function initPageSpecific() {
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('section.html')) {
        // Initialize section page
        initSectionPage();
    } else if (currentPath.includes('glossary.html')) {
        // Initialize glossary page
        initGlossaryPage();
    }
}

// Initialize the section page
function initSectionPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const sectionId = urlParams.get('id');
    
    if (!sectionId) {
        window.location.href = 'index.html';
        return;
    }
    
    // Load section content
    loadSectionContent(sectionId);
    
    // Set up navigation buttons
    setupSectionNavigation(sectionId);
}

// Load section content
function loadSectionContent(sectionId) {
    // This will be implemented in course-data.js
    // It will load the appropriate section content based on the sectionId
    if (typeof displaySectionContent === 'function') {
        displaySectionContent(sectionId);
    }
}

// Set up previous and next section navigation
function setupSectionNavigation(sectionId) {
    const prevButton = document.getElementById('prev-section');
    const nextButton = document.getElementById('next-section');
    
    if (!prevButton || !nextButton) return;
    
    // Get section index (assuming section IDs are in the format 'section1', 'section2', etc.)
    const currentSectionNumber = parseInt(sectionId.replace('section', ''));
    
    // Previous section
    if (currentSectionNumber > 1) {
        prevButton.href = `section.html?id=section${currentSectionNumber - 1}`;
    } else {
        prevButton.href = 'index.html';
    }
    
    // Next section
    if (currentSectionNumber < 8) {
        nextButton.href = `section.html?id=section${currentSectionNumber + 1}`;
    } else {
        nextButton.href = 'glossary.html';
    }
}

// Initialize the glossary page
function initGlossaryPage() {
    const searchInput = document.getElementById('glossary-search');
    const searchButton = document.getElementById('search-btn');
    
    if (searchInput && searchButton) {
        // Load glossary terms
        if (typeof displayGlossaryTerms === 'function') {
            displayGlossaryTerms();
        }
        
        // Set up search functionality
        searchButton.addEventListener('click', function() {
            if (typeof searchGlossary === 'function') {
                searchGlossary(searchInput.value);
            }
        });
        
        // Search on enter key
        searchInput.addEventListener('keyup', function(event) {
            if (event.key === 'Enter') {
                if (typeof searchGlossary === 'function') {
                    searchGlossary(searchInput.value);
                }
            }
        });
    }
}