(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Gauge-style scroll progress
  var gauge = document.getElementById("gaugeProgress");
  function updateGauge() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (gauge) gauge.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateGauge, { passive: true });
  updateGauge();

  // Stamp animation on hero load
  var stamp = document.getElementById("heroStamp");
  if (stamp) {
    if (reduceMotion) {
      stamp.classList.add("is-visible");
    } else {
      window.setTimeout(function () {
        stamp.classList.add("is-visible");
      }, 650);
    }
  }

  // Scroll reveal for docket sections
  var revealTargets = document.querySelectorAll(
    ".services .section-inner, .gallery .section-inner, .about-copy, .about-photo, .review-card, .review-cta, .location-copy, .location-map"
  );
  revealTargets.forEach(function (el) { el.setAttribute("data-reveal", ""); });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach(function (el) { observer.observe(el); });
  }
})();
