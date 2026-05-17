document.addEventListener('DOMContentLoaded', function () {
    const elements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    elements.forEach(el => observer.observe(el));

    const counters = document.querySelectorAll('.stat-number');
    const animateCount = (element) => {
        const target = parseFloat(element.dataset.target) || 0;
        const isDecimal = element.dataset.target.includes('.');
        const duration = 1200;
        const startTime = performance.now();

        const update = (time) => {
            const progress = Math.min((time - startTime) / duration, 1);
            const value = target * progress;
            element.textContent = isDecimal ? value.toFixed(2) : Math.round(value);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(counter => counterObserver.observe(counter));
});
