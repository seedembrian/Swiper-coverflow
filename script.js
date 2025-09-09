// Initialize Swiper when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing Swiper...');

    const swiperContainer = document.querySelector('.timeline-swiper');
    if (!swiperContainer) {
        console.error('Swiper container not found!');
        return;
    }

    const swiper = new Swiper('.timeline-swiper', {
        // Enable coverflow effect
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 3,
        spaceBetween: 30,
        
        // Coverflow effect parameters
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        
        // Initial slide (Robert Whitman - slide index 2)
        initialSlide: 2,
        
        // Loop mode - infinite carousel
        loop: true,
        
        // Speed of transitions
        speed: 600,
        
        // Events
        on: {
            // Update content when slide changes
            slideChange() {
                const realIndex = this.realIndex; // Use realIndex for loop mode
                updateContentWithReel(realIndex);
                updateTimeline(realIndex);
            },

            // Initialize content on swiper init
            init() {
                const swiperInstance = this;
                // Initialize timeline data first
                initializeTimeline();
                // Then update content and timeline using realIndex for loop mode
                const realIndex = swiperInstance.realIndex;
                updateContentWithReel(realIndex);
                updateTimeline(realIndex);

                // Init nav after swiper ready
                initializeNavigation(swiperInstance);
                finalizeInitialization(swiperInstance);

                // Keyboard navigation scoped to window but using instance
                window.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowLeft') swiperInstance.slidePrev();
                    if (e.key === 'ArrowRight') swiperInstance.slideNext();
                    if (e.key === ' ') {
                        e.preventDefault();
                        swiperInstance.slideNext();
                    }
                });

                // Autoplay disabled per user request
                // const onMouseEnter = () => stopAutoplay();
                // const onMouseLeave = () => startAutoplay(swiperInstance);
                // swiperContainer.addEventListener('mouseenter', onMouseEnter);
                // swiperContainer.addEventListener('mouseleave', onMouseLeave);
            },

            // Before transition start - simplified
            slideChangeTransitionStart() {
                // No special handling needed without reel effect
            },
        },
    });

    // Expose instance for optional global access (e.g., autoplay fallback)
    window.timelineSwiper = swiper;
    console.log('Swiper initialized:', swiper);

    // Touch/Swipe helpers are unnecessary (Swiper handles it),
    // but keep minimal custom fallback using the same instance if needed.
});

// Navigation buttons initialization
function initializeNavigation(swiperInstance) {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    console.log('Initializing navigation...', { prevBtn, nextBtn, swiperInstance });

    if (prevBtn && nextBtn && swiperInstance) {
        // Ensure listeners added once
        prevBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            swiperInstance.slidePrev();
        };
        nextBtn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            swiperInstance.slideNext();
        };
        
        console.log('Navigation buttons initialized successfully');
    } else {
        console.error('Navigation initialization failed', { prevBtn, nextBtn, swiperInstance });
    }
}

// Simple content update without reel effects
function updateContentWithReel(activeIndex) {
    const contentItems = document.querySelectorAll('.content-item');
    
    // Ensure activeIndex is within bounds (handle loop mode)
    const safeIndex = activeIndex % contentItems.length;
    
    console.log('Updating content for index:', safeIndex, 'of', contentItems.length);
    
    // Hide all items immediately
    contentItems.forEach((item, index) => {
        item.classList.remove('active');
        if (index !== safeIndex) {
            item.style.opacity = '0';
            item.style.visibility = 'hidden';
        }
    });
    
    // Show the correct item immediately
    const newItem = contentItems[safeIndex];
    if (newItem) {
        console.log('Showing content for slide:', safeIndex);
        newItem.style.opacity = '1';
        newItem.style.visibility = 'visible';
        newItem.classList.add('active');
    }
    
    // Update navigation button states
    updateNavigationButtons(safeIndex);
}

// Removed addExitingClass() - not needed without reel effect

// Legacy function for compatibility
function updateContent(activeIndex) {
    updateContentWithReel(activeIndex);
}

function updateNavigationButtons() {
    // Keep simple: always enabled; Swiper no-loop so edges naturally stop
}

// Remove custom touch handlers; Swiper already manages touch/drag

// Auto-play functionality (optional)
let autoplayInterval;
const autoplayDelay = 5000; // 5 seconds

function startAutoplay(instance) {
    const s = instance || window.timelineSwiper;
    if (!s) return;
    if (autoplayInterval) return; // prevent multiple intervals
    autoplayInterval = setInterval(() => {
        try {
            if (!s || !s.slides) return;
            if (s.activeIndex === s.slides.length - 1) {
                s.slideTo(0);
            } else {
                s.slideNext();
            }
        } catch (e) {
            console.warn('Autoplay error', e);
        }
    }, autoplayDelay);
}

function stopAutoplay() {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
}

// Pause autoplay on hover/interaction
// These listeners are attached in Swiper init when container exists

// Autoplay disabled - visibility change handler removed
// document.addEventListener('visibilitychange', () => {
//     if (document.hidden) {
//         stopAutoplay();
//     } else {
//         startAutoplay();
//     }
// });

// Read more functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('read-more')) {
        e.preventDefault();
        
        // Find the parent content item
        const contentItem = e.target.closest('.content-item');
        const descriptionText = contentItem.querySelector('.description-text');
        
        // Toggle between full text and truncated text
        if (descriptionText.classList.contains('expanded')) {
            descriptionText.classList.remove('expanded');
            e.target.textContent = 'Read More.';
        } else {
            descriptionText.classList.add('expanded');
            e.target.textContent = 'Read Less.';
        }
    }
});

// Timeline functionality
function initializeTimeline() {
    const slides = document.querySelectorAll('.swiper-slide');
    const slideYears = [];
    
    if (slides.length === 0) {
        console.error('No slides found for timeline initialization');
        return;
    }
    
    slides.forEach(slide => {
        const year = slide.getAttribute('data-year');
        if (year) {
            slideYears.push(parseInt(year));
        }
    });
    
    // Store years for calculations - use actual slide years for accurate timeline
    window.slideYears = slideYears;
    const minYear = Math.min(...slideYears);
    const maxYear = Math.max(...slideYears);
    window.timelineRange = { min: minYear, max: maxYear };
    
    console.log('Timeline initialized with years:', slideYears, 'Range:', minYear, '-', maxYear);
}

function updateTimeline(activeIndex) {
    // Safety check: ensure timeline data is initialized
    if (!window.slideYears || !window.timelineRange) {
        console.warn('Timeline not initialized yet, skipping update');
        return;
    }
    
    // Ensure activeIndex is within bounds
    const safeIndex = activeIndex % window.slideYears.length;
    
    if (!window.slideYears[safeIndex]) {
        console.warn('Invalid slide index:', safeIndex);
        return;
    }
    
    const currentYear = window.slideYears[safeIndex];
    const { min, max } = window.timelineRange;
    
    // Calculate position percentage (0-100%) based on slide index for even distribution
    const percentage = (safeIndex / (window.slideYears.length - 1)) * 100;
    
    console.log('Timeline update:', { safeIndex, currentYear, percentage });
    
    // Update indicator position
    const indicator = document.getElementById('timeline-indicator');
    const progress = document.getElementById('timeline-progress');
    
    if (indicator && progress) {
        indicator.style.left = percentage + '%';
        progress.style.width = percentage + '%';
    }
    
    // Update year mark active state
    const yearMarks = document.querySelectorAll('.year-mark');
    yearMarks.forEach(mark => {
        mark.classList.remove('active');
        const markYear = parseInt(mark.getAttribute('data-year'));
        if (markYear === currentYear) {
            mark.classList.add('active');
        }
    });
}

// Final initialization when everything is ready
function finalizeInitialization(swiperInstance) {
    if (swiperInstance) {
        // Set initial content using realIndex for loop mode
        updateContent(swiperInstance.realIndex);
        
        // Autoplay disabled per user request
        // startAutoplay();
        
        // Add loading animation
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 500);
        
        console.log('Timeline fully initialized');
    }
}

// Resize handler for responsive behavior
// Swiper handles resize internally; no global access needed

// Performance optimization: Lazy loading for images
const observerOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1
};

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        }
    });
}, observerOptions);

// Observe all images for lazy loading
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});
