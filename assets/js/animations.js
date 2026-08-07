/**
 * GSAP & Scroll Trigger Animation Handler
 * Elegant, luxury animations (Fade-Up, Counter Reveal, Image Zoom, Gallery Reveal)
 */
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll triggers
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Trigger counter animation if element is a stat counter
        if (entry.target.classList.contains('counter-value')) {
          animateCounter(entry.target);
        }

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe fade-up elements
  const fadeElements = document.querySelectorAll('.animate-fade-up, .gallery-reveal');
  fadeElements.forEach(el => scrollObserver.observe(el));

  // Observe stat counter elements
  const counters = document.querySelectorAll('.counter-value');
  counters.forEach(counter => scrollObserver.observe(counter));

  // Smooth Counter Animation Helper Function
  function animateCounter(counterEl) {
    const target = parseInt(counterEl.getAttribute('data-target') || '100');
    const suffix = counterEl.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out quad formula
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);

      counterEl.innerText = `${currentValue}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterEl.innerText = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(update);
  }

  // Safe GSAP enhancement check
  if (window.gsap && document.querySelectorAll('.hero-title-gsap').length > 0) {
    gsap.from('.hero-title-gsap', {
      opacity: 0,
      y: 40,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.2
    });
  }
});
