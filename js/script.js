document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggle && navbar) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
            
            // Toggle icon bars to X
            const icon = mobileToggle.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // ==========================================================================
    // INTERSECTION OBSERVER FOR ACTIVE NAVIGATION LINK HIGHLIGHTING
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Highlights as section is near center
        threshold: 0
    };
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));

    // ==========================================================================
    // LIGHTBOX ZOOM COMPONENT FOR CERTIFICATES AND AWARDS
    // ==========================================================================
    const zoomableCards = document.querySelectorAll('.zoomable-card');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    
    if (lightboxModal && lightboxImg && lightboxClose) {
        zoomableCards.forEach(card => {
            card.addEventListener('click', () => {
                const imgPath = card.getAttribute('data-image');
                const imgAlt = card.querySelector('img').getAttribute('alt');
                
                // Load details into Lightbox
                lightboxImg.setAttribute('src', imgPath);
                lightboxImg.setAttribute('alt', imgAlt);
                
                // Activate modal
                lightboxModal.classList.add('active');
                lightboxModal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden'; // Stop page scrolling
            });
        });
        
        // Close event handlers
        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            lightboxModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // Re-enable page scrolling
            
            // Clear content after animation completes
            setTimeout(() => {
                lightboxImg.setAttribute('src', '');
                lightboxImg.setAttribute('alt', '');
            }, 300);
        };
        
        lightboxClose.addEventListener('click', closeLightbox);
        
        // Close when clicking overlay backdrop outside image
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });
        
        // Keyboard accessibility: Escape key closes modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // ==========================================================================
    // DYNAMIC COPYRIGHT YEAR AUTO-UPDATE
    // ==========================================================================
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // ==========================================================================
    // LAZY LOAD PROJECT VIDEOS ON INTERSECTION
    // ==========================================================================
    const lazyVideos = document.querySelectorAll('video.lazy-video');
    
    if ('IntersectionObserver' in window) {
        const videoObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const video = entry.target;
                    const sources = video.querySelectorAll('source');
                    
                    sources.forEach(source => {
                        if (source.dataset.src) {
                            source.src = source.dataset.src;
                        }
                    });
                    
                    video.load();
                    
                    // Start playing video when in viewport
                    const playPromise = video.play();
                    if (playPromise !== undefined) {
                        playPromise.catch(error => {
                            console.log("Auto-play prevented or interrupted:", error);
                        });
                    }
                    
                    video.classList.remove('lazy-video');
                    observer.unobserve(video);
                }
            });
        });
        
        lazyVideos.forEach(video => {
            videoObserver.observe(video);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        lazyVideos.forEach(video => {
            const sources = video.querySelectorAll('source');
            sources.forEach(source => {
                if (source.dataset.src) {
                    source.src = source.dataset.src;
                }
            });
            video.load();
        });
    }
});
