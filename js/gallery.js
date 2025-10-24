/**
 * Bar Südwest - Gallery & Lightbox
 * Interactive image gallery with lightbox functionality
 */

// ====================================
// GALLERY LIGHTBOX
// ====================================

class Lightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImage = document.getElementById('lightboxImage');
        this.lightboxCounter = document.getElementById('lightboxCounter');
        this.closeBtn = document.getElementById('lightboxClose');
        this.prevBtn = document.getElementById('lightboxPrev');
        this.nextBtn = document.getElementById('lightboxNext');
        this.galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
        this.currentIndex = 0;

        this.init();
    }

    init() {
        // Add click event to gallery items
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.open(index);
            });

            // Add keyboard support
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `Bild ${index + 1} von ${this.galleryItems.length} ansehen`);

            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.open(index);
                }
            });
        });

        // Close button
        this.closeBtn.addEventListener('click', () => this.close());

        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Click outside image to close
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.close();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;

            switch(e.key) {
                case 'Escape':
                    this.close();
                    break;
                case 'ArrowLeft':
                    this.prev();
                    break;
                case 'ArrowRight':
                    this.next();
                    break;
            }
        });

        // Touch/swipe support for mobile
        this.addTouchSupport();
    }

    open(index) {
        this.currentIndex = index;
        this.updateImage();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling

        // Focus management
        this.closeBtn.focus();
    }

    close() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling

        // Return focus to the gallery item that was clicked
        if (this.galleryItems[this.currentIndex]) {
            this.galleryItems[this.currentIndex].focus();
        }
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.galleryItems.length) % this.galleryItems.length;
        this.updateImage();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.galleryItems.length;
        this.updateImage();
    }

    updateImage() {
        const item = this.galleryItems[this.currentIndex];
        const img = item.querySelector('img');

        // Fade out
        this.lightboxImage.style.opacity = '0';

        setTimeout(() => {
            this.lightboxImage.src = img.src;
            this.lightboxImage.alt = img.alt;
            this.updateCounter();

            // Fade in
            this.lightboxImage.style.opacity = '1';
        }, 150);
    }

    updateCounter() {
        this.lightboxCounter.textContent = `${this.currentIndex + 1} / ${this.galleryItems.length}`;
    }

    addTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;

        this.lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        this.lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        }, false);

        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next image
                    this.next();
                } else {
                    // Swipe right - previous image
                    this.prev();
                }
            }
        };

        this.handleSwipe = handleSwipe;
    }
}

// ====================================
// GALLERY ANIMATIONS
// ====================================

function addGalleryHoverEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
}

// ====================================
// LAZY LOAD GALLERY IMAGES
// ====================================

function lazyLoadGalleryImages() {
    const images = document.querySelectorAll('.gallery-item img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                // Add loading animation
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';

                // Load image
                img.addEventListener('load', () => {
                    img.style.opacity = '1';
                });

                // If image is already cached
                if (img.complete) {
                    img.style.opacity = '1';
                }

                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    images.forEach(img => imageObserver.observe(img));
}

// ====================================
// GALLERY FILTERING (if needed in future)
// ====================================

class GalleryFilter {
    constructor() {
        this.items = document.querySelectorAll('.gallery-item');
        this.filters = document.querySelectorAll('[data-filter]');
    }

    init() {
        this.filters.forEach(filter => {
            filter.addEventListener('click', (e) => {
                const filterValue = e.target.dataset.filter;
                this.filter(filterValue);
            });
        });
    }

    filter(category) {
        this.items.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ====================================
// GALLERY GRID LAYOUT OPTIMIZATION
// ====================================

function optimizeGalleryLayout() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;

    // Masonry-style layout for varied image sizes (optional enhancement)
    const items = galleryGrid.querySelectorAll('.gallery-item');

    // Calculate optimal column count based on viewport
    const updateLayout = () => {
        const containerWidth = galleryGrid.offsetWidth;
        const itemWidth = 300; // Minimum width from CSS
        const gap = 16; // Gap from CSS
        const columns = Math.floor((containerWidth + gap) / (itemWidth + gap));

        galleryGrid.style.gridTemplateColumns = `repeat(${Math.max(1, columns)}, 1fr)`;
    };

    window.addEventListener('resize', debounce(updateLayout, 250));
    updateLayout();
}

// ====================================
// IMAGE PRELOADING
// ====================================

function preloadGalleryImages() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const images = Array.from(galleryItems).map(img => img.src);

    // Preload images in background
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ====================================
// UTILITY FUNCTIONS
// ====================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ====================================
// INITIALIZATION
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize lightbox
    const lightbox = new Lightbox();

    // Add hover effects
    addGalleryHoverEffects();

    // Lazy load images
    lazyLoadGalleryImages();

    // Optimize layout
    optimizeGalleryLayout();

    // Preload images for better UX
    setTimeout(preloadGalleryImages, 1000);

    console.log('Gallery initialized successfully!');
});

// ====================================
// EXPORT FOR POTENTIAL MODULE USE
// ====================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Lightbox, GalleryFilter };
}
