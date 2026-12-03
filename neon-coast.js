/* Neon Coast — Desktop Launcher & Rebranding Helper */
(function () {
  'use strict';

  function applyBranding() {
    try {
      if (document.title && document.title.indexOf('Neon Coast') === -1) {
        document.title = 'Neon Coast — Open-World Sandbox';
      }
    } catch (err) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyBranding);
  } else {
    applyBranding();
  }
})();
