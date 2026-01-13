// Queen Orange - Main JavaScript

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initMobileMenu();
    initScrollEffects();
    initAnimations();
});

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Initialize animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all product cards and category cards
    document.querySelectorAll('.product-card, .category-card').forEach(el => {
        observer.observe(el);
    });
}

// Scroll effects
function initScrollEffects() {
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Format price
function formatPrice(price) {
    return '₹' + price.toLocaleString('en-IN');
}

// Calculate discount percentage
function calculateDiscount(originalPrice, currentPrice) {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Render product card
function renderProductCard(product) {
    const discount = product.discount || calculateDiscount(product.originalPrice, product.price);
    
    return `
        <div class="product-card">
            <a href="product.html?id=${product.id}" class="product-link">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
                    ${product.bestseller ? '<span class="bestseller-badge">Bestseller</span>' : ''}
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                </div>
            </a>
            <button class="btn btn-primary add-to-cart-btn" onclick="quickAddToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
}

// Render featured product card (premium design)
function renderFeaturedProductCard(product) {
    const discount = product.discount || calculateDiscount(product.originalPrice, product.price);
    
    return `
        <div class="featured-product-card">
            ${discount > 0 ? `<span class="featured-product-badge">${discount}% OFF</span>` : ''}
            <a href="product.html?id=${product.id}" class="featured-product-link">
                <div class="featured-product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="featured-product-info">
                    <div class="featured-product-category">${product.category}</div>
                    <h3 class="featured-product-name">${product.name}</h3>
                    <div class="featured-product-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                </div>
            </a>
            <button class="featured-add-to-cart" onclick="quickAddToCart(${product.id})">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 2L7.17 4M16.84 4L15 2M12 10V14M8 14H16"/>
                </svg>
                Add to Cart
            </button>
        </div>
    `;
}

// Render bestseller product card (horizontal scroll design)
function renderBestsellerProductCard(product, rank) {
    return `
        <div class="bestseller-card">
            <span class="bestseller-rank">#${rank}</span>
            <a href="product.html?id=${product.id}" class="bestseller-link">
                <div class="bestseller-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="bestseller-info">
                    <h3 class="bestseller-name">${product.name}</h3>
                    <div class="bestseller-rating">
                        <span class="rating-stars">⭐⭐⭐⭐⭐</span>
                        <span class="rating-count">(${Math.floor(Math.random() * 200) + 50})</span>
                    </div>
                    <div class="bestseller-price">
                        <span class="current-price">${formatPrice(product.price)}</span>
                        ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
                    </div>
                </div>
            </a>
            <button class="bestseller-add-to-cart" onclick="quickAddToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
}

// Scroll bestsellers
function scrollBestsellers(direction) {
    const container = document.querySelector('.bestsellers-scroll-container');
    if (container) {
        const scrollAmount = 320;
        const currentScroll = container.scrollLeft;
        const targetScroll = direction === 'left' 
            ? currentScroll - scrollAmount 
            : currentScroll + scrollAmount;
        
        container.scrollTo({
            left: targetScroll,
            behavior: 'smooth'
        });
    }
}

// Quick add to cart (uses first available size)
function quickAddToCart(productId) {
    const product = getProductById(productId);
    if (product && product.sizes && product.sizes.length > 0) {
        const success = addToCart(productId, product.sizes[0], 1);
        if (success) {
            showNotification('Added to cart!');
        }
    }
}

// Share product
function shareProduct(productId) {
    const product = getProductById(productId);
    if (product) {
        const url = window.location.origin + '/product.html?id=' + productId;
        const text = `Check out ${product.name} at Queen Orange - Only ${formatPrice(product.price)}!`;
        
        if (navigator.share) {
            navigator.share({
                title: product.name,
                text: text,
                url: url
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(url).then(() => {
                showNotification('Link copied to clipboard!');
            });
        }
    }
}

// Order via WhatsApp (single product)
function orderViaWhatsApp(productId, size, quantity) {
    const product = getProductById(productId);
    if (product) {
        const message = encodeURIComponent(
            `Hello Queen Orange! I want to order:\n\n${product.name}\nSize: ${size}\nQuantity: ${quantity}\nPrice: ${formatPrice(product.price)}\n\nTotal: ${formatPrice(product.price * quantity)}`
        );
        window.open(getWhatsAppLink(message), '_blank');
    }
}

// Get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Set URL parameter
function setUrlParameter(name, value) {
    const url = new URL(window.location);
    if (value) {
        url.searchParams.set(name, value);
    } else {
        url.searchParams.delete(name);
    }
    window.history.pushState({}, '', url);
}

// Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Newsletter subscription (demo)
function subscribeNewsletter(email) {
    if (!email || !email.includes('@')) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    // In a real app, this would send to backend
    showNotification('Thank you for subscribing!');
}

