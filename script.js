document.addEventListener('DOMContentLoaded', () => {
    // Scroll reveal animation for sections
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add hidden classes to elements we want to animate
    const elementsToAnimate = [
        ...document.querySelectorAll('.problem h2, .problem-text'),
        ...document.querySelectorAll('.solution-visual, .solution-content'),
        ...document.querySelectorAll('.feature-card'),
        ...document.querySelectorAll('.step'),
        ...document.querySelectorAll('.cta-container')
    ];

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // Handle intersection changes
    const styleSheet = document.createElement('style');
    styleSheet.innerText = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .feature-card.visible, .step.visible {
            transition-delay: calc(var(--delay) * 0.15s);
        }
    `;
    document.head.appendChild(styleSheet);
    
    // Add custom delays to grid items
    document.querySelectorAll('.feature-card').forEach((el, index) => {
        el.style.setProperty('--delay', index);
    });
    
    document.querySelectorAll('.step').forEach((el, index) => {
        el.style.setProperty('--delay', index);
    });
});
