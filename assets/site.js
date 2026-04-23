/* ==========================================================
   SEEK · Minimal JS (nav is now inlined in HTML)
   Only handles: mobile menu toggle
   ========================================================== */
(function() {
  function init() {
    const toggle = document.getElementById('nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', function() {
        const open = links.style.display === 'flex';
        if (open) {
          links.style.display = '';
        } else {
          links.style.display = 'flex';
          links.style.position = 'absolute';
          links.style.top = '100%';
          links.style.left = '0';
          links.style.right = '0';
          links.style.background = 'rgba(10,15,13,0.95)';
          links.style.flexDirection = 'column';
          links.style.padding = '20px';
          links.style.gap = '16px';
          links.style.borderBottom = '1px solid rgba(232,239,233,0.08)';
        }
      });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
