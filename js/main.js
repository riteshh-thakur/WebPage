// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create hamburger menu
    const navContainer = document.querySelector('.nav-container');
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    // Insert hamburger before nav-menu
    const navMenu = document.querySelector('.nav-menu');
    navContainer.insertBefore(hamburger, navMenu);
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Search functionality
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.addEventListener('click', function() {
        // Simple search alert - can be expanded to full search functionality
        const searchTerm = prompt('What are you looking for?');
        if (searchTerm) {
            console.log('Searching for:', searchTerm);
            // Here you would typically implement actual search functionality
            alert(`Searching for: ${searchTerm}`);
        }
    });
    
    // Shop Now button functionality
    const shopNowBtn = document.querySelector('.shop-now-btn');
    shopNowBtn.addEventListener('click', function() {
        console.log('Shop Now clicked');
        // Here you would typically redirect to shop page
        alert('Redirecting to shop...');
    });
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active state to navigation items based on scroll position
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Dropdown menu functionality for mobile
function handleDropdownClick() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (window.innerWidth <= 768) {
            // Mobile: click to toggle
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
            });
        } else {
            // Desktop: hover functionality (handled by CSS)
            menu.style.display = '';
        }
    });
}

// Handle window resize
window.addEventListener('resize', handleDropdownClick);
handleDropdownClick();

// Product Image Gallery Functionality
document.addEventListener('DOMContentLoaded', function() {
    const images = ['image2.png', 'image3.png', 'image4.png', 'image5.png', 'image6.png', 'image7.png', 'image8.png', 'image2.png'];
    let currentImageIndex = 0;
    const mainImage = document.querySelector('.main-image');
    const dots = document.querySelectorAll('.dot');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevArrow = document.querySelector('.prev-arrow');
    const nextArrow = document.querySelector('.next-arrow');
    
    // Function to update main image
    function updateImage(index) {
        mainImage.src = images[index];
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        // Update thumbnail borders
        thumbnails.forEach((thumb, i) => {
            if (i === index) {
                thumb.style.borderColor = '#2a9d8f';
            } else {
                thumb.style.borderColor = 'transparent';
            }
        });
        
        currentImageIndex = index;
    }
    
    // Previous arrow click
    prevArrow.addEventListener('click', function() {
        const newIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
        updateImage(newIndex);
    });
    
    // Next arrow click
    nextArrow.addEventListener('click', function() {
        const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
        updateImage(newIndex);
    });
    
    // Dot click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            updateImage(index);
        });
    });
    
    // Thumbnail click
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', function() {
            updateImage(index);
        });
    });
    
    // Auto-rotate images every 5 seconds
    setInterval(function() {
        const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
        updateImage(newIndex);
    }, 5000);
    
    // Bullet selection functionality
    const bulletOptions = document.querySelectorAll('.bullet-option');
    const contentPanels = document.querySelectorAll('.content-panel');
    
    bulletOptions.forEach(option => {
        option.addEventListener('change', function() {
            const selectedValue = this.querySelector('input[type="radio"]').value;
            
            // Hide all content panels
            contentPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            // Show selected content panel
            const targetPanel = document.getElementById(`${selectedValue}-content`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
    
    // Add to Cart functionality
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', function() {
        // Get selected fragrance
        const selectedFragrance = document.querySelector('input[name="fragrance"]:checked') || 
                                 document.querySelector('input[name="fragrance-double"]:checked');
        
        if (selectedFragrance) {
            const fragranceName = selectedFragrance.value;
            const fragranceLabel = selectedFragrance.nextElementSibling.textContent;
            
            // Get selected subscription type
            const selectedOption = document.querySelector('.frequency-option:hover') ||
                                 document.querySelector('.frequency-option');
            
            if (selectedOption) {
                const optionLabel = selectedOption.querySelector('label').textContent;
                const price = selectedOption.querySelector('.price').textContent;
                
                console.log(`Added to cart: ${fragranceLabel} - ${optionLabel} - ${price}`);
                alert(`Added to cart:\n${fragranceLabel}\n${optionLabel}\n${price}`);
            }
        } else {
            alert('Please select a fragrance option');
        }
    });
    
    // Frequency option selection
    const frequencyOptions = document.querySelectorAll('.frequency-option');
    frequencyOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove previous selections in the same subscription card
            const card = this.closest('.option-card');
            card.querySelectorAll('.frequency-option').forEach(opt => {
                opt.style.borderColor = '#dee2e6';
                opt.style.backgroundColor = 'white';
            });
            
            // Highlight selected option
            this.style.borderColor = '#2a9d8f';
            this.style.backgroundColor = 'rgba(42, 157, 143, 0.05)';
        });
    });
});

// Collection Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const accordionHeaders = document.querySelectorAll('.collection-accordion .accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const accordionBody = accordionItem.querySelector('.accordion-body');
            const icon = this.querySelector('.accordion-icon');
            
            // Close all other accordion items
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    const otherItem = otherHeader.parentElement;
                    const otherBody = otherItem.querySelector('.accordion-body');
                    const otherIcon = otherHeader.querySelector('.accordion-icon');
                    
                    otherItem.classList.remove('active');
                    otherBody.classList.remove('expanded');
                    otherIcon.textContent = '+';
                }
            });
            
            // Toggle current accordion item
            if (accordionItem.classList.contains('active')) {
                accordionItem.classList.remove('active');
                accordionBody.classList.remove('expanded');
                icon.textContent = '+';
            } else {
                accordionItem.classList.add('active');
                accordionBody.classList.add('expanded');
                icon.textContent = '-';
            }
        });
    });
});

// Hamburger Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Handle dropdown toggles in mobile
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdown = this.parentElement;
                dropdown.classList.toggle('active');
            }
        });
    });
    
    // Close dropdowns when window resizes to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
});
