(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Auto-collapse mobile nav after clicking a link
  var navLinks = document.querySelectorAll("#navbarMain .nav-link");
  var collapseEl = document.getElementById("navbarMain");
  if (collapseEl && window.bootstrap) {
    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (collapseEl.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
        }
      });
    });
  }

  // Add a solid background to the navbar after scroll
  var nav = document.getElementById("mainNav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
