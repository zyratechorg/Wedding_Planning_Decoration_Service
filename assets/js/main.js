/**
 * Main JavaScript File for Luxury Wedding Planning Template
 * Handles navigation, dropdown toggles, portfolio filtering, before/after slider, modal handling, calculations
 */
document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Shrink Effect
  const header = document.querySelector('.site-header, .dashboard-header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Mobile Navigation Menu Toggle
  const navToggler = document.querySelector('.navbar-toggler');
  const navCollapse = document.querySelector('.navbar-collapse');
  if (navToggler && navCollapse) {
    navToggler.addEventListener('click', (e) => {
      e.stopPropagation();
      navCollapse.classList.toggle('show');
    });
  }


  // Close dropdowns & navbar collapse when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      document.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
    }
    if (navCollapse && !e.target.closest('.navbar')) {
      navCollapse.classList.remove('show');
    }
  });

  // Filterable Portfolio Gallery
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && portfolioItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active', 'btn-luxury-gold'));
        filterBtns.forEach(b => b.classList.add('btn-luxury-outline'));
        
        btn.classList.remove('btn-luxury-outline');
        btn.classList.add('active', 'btn-luxury-gold');

        const filterValue = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
          if (filterValue === 'all' || item.classList.contains(filterValue)) {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => {
              item.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Before / After Transformation Slider
  const baContainers = document.querySelectorAll('.before-after-container');
  baContainers.forEach(container => {
    const afterWrapper = container.querySelector('.after-img-wrapper');
    const innerImg = afterWrapper ? afterWrapper.querySelector('img') : null;
    const handle = container.querySelector('.slider-handle');
    let isDragging = false;

    const syncInnerImgWidth = () => {
      if (innerImg && container) {
        innerImg.style.width = `${container.offsetWidth}px`;
      }
    };

    window.addEventListener('resize', syncInnerImgWidth);
    setTimeout(syncInnerImgWidth, 100);

    if (afterWrapper && handle) {
      const updateSlider = (x) => {
        const rect = container.getBoundingClientRect();
        let posX = x - rect.left;
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;

        const percentage = (posX / rect.width) * 100;
        afterWrapper.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
        syncInnerImgWidth();
      };

      container.addEventListener('mousedown', (e) => {
        isDragging = true;
        updateSlider(e.clientX);
      });

      window.addEventListener('mouseup', () => {
        isDragging = false;
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSlider(e.clientX);
      });

      // Touch events for mobile
      container.addEventListener('touchstart', (e) => {
        isDragging = true;
        updateSlider(e.touches[0].clientX);
      });

      window.addEventListener('touchend', () => {
        isDragging = false;
      });

      window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSlider(e.touches[0].clientX);
      });
    }
  });

  // Interactive Package Calculator (UI only)
  const calcForm = document.getElementById('wedding-calculator-form');
  if (calcForm) {
    const guestInput = document.getElementById('calc-guests');
    const packageSelect = document.getElementById('calc-package');
    const destSelect = document.getElementById('calc-destination');
    const totalDisplay = document.getElementById('calc-total-estimate');

    const updateEstimate = () => {
      const guests = parseInt(guestInput?.value || 100);
      const pkgMultiplier = parseFloat(packageSelect?.value || 1);
      const isDest = destSelect?.value === 'yes' ? 1.4 : 1;

      const basePrice = 5000 * pkgMultiplier;
      const perGuestPrice = 120 * pkgMultiplier;
      const total = Math.round((basePrice + (guests * perGuestPrice)) * isDest);

      if (totalDisplay) {
        totalDisplay.innerText = `$${total.toLocaleString()}`;
      }
    };

    if (guestInput) guestInput.addEventListener('input', updateEstimate);
    if (packageSelect) packageSelect.addEventListener('change', updateEstimate);
    if (destSelect) destSelect.addEventListener('change', updateEstimate);
    updateEstimate();
  }

  // Toast / Download Notification Simulation
  const downloadChecklistBtns = document.querySelectorAll('.download-checklist-btn');
  downloadChecklistBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('💍 Luxury Wedding Planning Checklist PDF download initiated! Check your downloads folder.');
    });
  });

  // Back to Top Button Auto-Creation & Event Listener
  let backToTopBtn = document.querySelector('.back-to-top-btn');
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top-btn';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.setAttribute('title', 'Back to Top');
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);
  }

  const toggleBackToTop = () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleBackToTop);
  toggleBackToTop();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

