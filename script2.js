document.addEventListener('DOMContentLoaded', () => {

    // ========== Navbar Scroll Effect ==========
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ========== Scroll Animations (Intersection Observer) ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll(
        '.story-card, .product-card, .anatomy-feature, .testimonial-card, .lead-gen-card, .section-header'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.7s ease-out ${index * 0.1}s, transform 0.7s ease-out ${index * 0.1}s`;
        fadeObserver.observe(el);
    });

    // ========== Hero Video Player (Play/Pause Toggle) ==========
    const heroVideo = document.getElementById('heroVideo');
    const videoContainer = document.getElementById('videoContainer');
    const videoPlayOverlay = document.getElementById('videoPlayOverlay');
    const videoPlayBtn = document.getElementById('videoPlayBtn');

    if (heroVideo && videoContainer) {
        // Click play button or container to toggle play/pause
        const toggleVideo = () => {
            if (heroVideo.paused) {
                heroVideo.play().then(() => {
                    videoContainer.classList.add('playing');
                }).catch(() => {
                    // Video file not found or can't play
                    console.log('Video could not be played. Make sure assets/hero-video.mp4 exists.');
                });
            } else {
                heroVideo.pause();
                videoContainer.classList.remove('playing');
            }
        };

        if (videoPlayBtn) videoPlayBtn.addEventListener('click', toggleVideo);
        videoContainer.addEventListener('click', (e) => {
            // Only toggle if clicking the video itself (not the play button, which has its own handler)
            if (e.target === heroVideo || e.target === videoContainer || videoContainer.classList.contains('playing')) {
                toggleVideo();
            }
        });

        // When video ends, show overlay again
        heroVideo.addEventListener('ended', () => {
            videoContainer.classList.remove('playing');
        });

        // If video source fails to load, keep poster image visible
        const source = heroVideo.querySelector('source');
        if (source) {
            source.addEventListener('error', () => {
                // No video file — poster image stays visible, play button stays
                console.log('No video file found at assets/hero-video.mp4. Poster image is displayed.');
            });
        }
    }

    // ========== FAQ Accordion ==========
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');

        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-content').style.maxHeight = null;
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // ========== Form Submission ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // Loading state
            btn.textContent = 'Sending...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            // Simulate network request
            setTimeout(() => {
                btn.textContent = '✓ Request Sent!';
                btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
                btn.style.boxShadow = '0 8px 32px rgba(76, 175, 80, 0.3)';

                contactForm.reset();

                // Reset button after 3 seconds
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.opacity = '1';
                    btn.style.background = '';
                    btn.style.boxShadow = '';
                }, 3000);
            }, 1500);
        });
    }
});
