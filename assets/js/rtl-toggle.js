/**
 * RTL Layout Toggle System with LocalStorage Persistence
 * Toggles document direction between LTR and RTL seamlessly across all pages
 */
(function() {
  const RTL_KEY = 'aura_wedding_rtl';

  function getSavedRTL() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('dir') === 'rtl' || urlParams.get('rtl') === 'true') {
        return 'rtl';
      }
    } catch (e) {}
    return localStorage.getItem(RTL_KEY) || 'ltr';
  }

  function applyRTL(direction) {
    if (direction === 'rtl') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.body.classList.add('rtl-mode');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.body.classList.remove('rtl-mode');
    }

    const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
    rtlBtns.forEach(btn => {
      if (direction === 'rtl') {
        btn.innerText = 'LTR';
        btn.setAttribute('aria-label', 'Switch to LTR Layout');
        btn.setAttribute('title', 'Switch to LTR Layout');
      } else {
        btn.innerText = 'RTL';
        btn.setAttribute('aria-label', 'Switch to RTL Layout');
        btn.setAttribute('title', 'Switch to RTL Layout');
      }
    });
  }

  function toggleRTL() {
    const currentRTL = getSavedRTL();
    const newRTL = currentRTL === 'rtl' ? 'ltr' : 'rtl';
    localStorage.setItem(RTL_KEY, newRTL);
    applyRTL(newRTL);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedRTL = getSavedRTL();
    applyRTL(savedRTL);

    const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');
    rtlBtns.forEach(btn => {
      btn.addEventListener('click', toggleRTL);
    });
  });

  // Immediate execution before render
  const immediateRTL = getSavedRTL();
  if (immediateRTL === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
  }
})();
