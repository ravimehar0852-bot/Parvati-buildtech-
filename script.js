/* =====================================================
   PARVATI BUILDTECH — Main JavaScript
===================================================== */

(function () {
  "use strict";

  /* ---- NAVBAR SCROLL ---- */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    highlightNavLink();
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- MOBILE NAV ---- */
  const navToggle = document.getElementById("navToggle");
  const navLinksEl = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    navLinksEl.classList.toggle("open");
    const spans = navToggle.querySelectorAll("span");
    spans[0].style.transform = navLinksEl.classList.contains("open")
      ? "rotate(45deg) translate(5px, 5px)"
      : "";
    spans[1].style.opacity = navLinksEl.classList.contains("open") ? "0" : "1";
    spans[2].style.transform = navLinksEl.classList.contains("open")
      ? "rotate(-45deg) translate(5px, -5px)"
      : "";
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinksEl.classList.remove("open");
      const spans = navToggle.querySelectorAll("span");
      spans.forEach((s) => (s.style.transform = s.style.opacity = ""));
    });
  });

  /* ---- ACTIVE NAV HIGHLIGHT ---- */
  function highlightNavLink() {
    const sections = document.querySelectorAll("section[id]");
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  /* ---- ANIMATED COUNTERS ---- */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 2000;
    const step = (target / duration) * 16;
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  document
    .querySelectorAll("[data-target]")
    .forEach((el) => counterObserver.observe(el));

  /* ---- SCROLL REVEAL ---- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  // Add reveal class to elements
  const revealSelectors = [
    ".about-images",
    ".about-content",
    ".service-card",
    ".why-content",
    ".why-image",
    ".gallery-item",
    ".testimonial-card",
    ".contact-info",
    ".contact-form",
    ".stat-item",
    ".section-header",
    ".why-feature",
    ".pillar",
  ];
  revealSelectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add("reveal");
      if (i < 6) el.classList.add("reveal-delay-" + (i + 1));
      revealObserver.observe(el);
    });
  });

  /* ---- HERO PARTICLES ---- */
  const particlesContainer = document.getElementById("particles");
  if (particlesContainer) {
    const count = 30;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement("div");
      dot.style.cssText = `
        position: absolute;
        width: ${Math.random() * 3 + 1}px;
        height: ${Math.random() * 3 + 1}px;
        background: rgba(201,168,76,${Math.random() * 0.4 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particle-float ${Math.random() * 10 + 8}s ease-in-out infinite;
        animation-delay: ${Math.random() * -10}s;
      `;
      particlesContainer.appendChild(dot);
    }

    // Inject particle keyframe
    const style = document.createElement("style");
    style.textContent = `
      @keyframes particle-float {
        0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
        25%       { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.2); opacity: 1; }
        50%       { transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) scale(0.8); opacity: 0.4; }
        75%       { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(1.1); opacity: 0.8; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ---- GALLERY FILTER ---- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      galleryItems.forEach((item) => {
        const cat = item.getAttribute("data-cat");
        const show = filter === "all" || cat === filter;
        item.style.opacity = "0";
        item.style.transform = "scale(0.95)";
        item.style.transition = "opacity 0.3s, transform 0.3s";

        setTimeout(() => {
          item.style.display = show ? "" : "none";
          if (show) {
            requestAnimationFrame(() => {
              item.style.opacity = "1";
              item.style.transform = "scale(1)";
            });
          }
        }, 150);
      });
    });
  });

  /* ---- TESTIMONIALS SLIDER ---- */
  const track = document.getElementById("testimonialsTrack");
  const cards = track ? track.querySelectorAll(".testimonial-card") : [];
  const dotsContainer = document.getElementById("testiDots");
  const prevBtn = document.getElementById("testiPrev");
  const nextBtn = document.getElementById("testiNext");

  let currentSlide = 0;
  let visibleCount = 3;
  let autoSlideTimer;

  function getVisibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    visibleCount = getVisibleCount();
    const total = Math.ceil(cards.length / visibleCount);
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("div");
      dot.className = "testi-dot" + (i === currentSlide ? " active" : "");
      dot.addEventListener("click", () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    visibleCount = getVisibleCount();
    const total = Math.ceil(cards.length / visibleCount);
    currentSlide = Math.max(0, Math.min(index, total - 1));

    // Calculate card width
    if (cards.length === 0) return;
    const cardWidth = cards[0].offsetWidth + 28; // gap 28px
    track.style.transition = "transform 0.5s cubic-bezier(0.4,0,0.2,1)";
    track.style.transform = `translateX(-${currentSlide * visibleCount * cardWidth}px)`;

    // Update dots
    document.querySelectorAll(".testi-dot").forEach((d, i) => {
      d.classList.toggle("active", i === currentSlide);
    });
  }

  function nextSlide() {
    visibleCount = getVisibleCount();
    const total = Math.ceil(cards.length / visibleCount);
    goTo(currentSlide + 1 >= total ? 0 : currentSlide + 1);
  }

  function prevSlide() {
    visibleCount = getVisibleCount();
    const total = Math.ceil(cards.length / visibleCount);
    goTo(currentSlide - 1 < 0 ? total - 1 : currentSlide - 1);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { prevSlide(); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { nextSlide(); resetAuto(); });

  function resetAuto() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 5000);
  }

  function initSlider() {
    buildDots();
    goTo(0);
    resetAuto();
  }

  if (track) {
    initSlider();
    window.addEventListener("resize", () => {
      currentSlide = 0;
      initSlider();
    });
  }

  /* ---- CONTACT FORM ---- */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector("button[type=submit]");
      submitBtn.textContent = "Sending…";
      submitBtn.disabled = true;

      setTimeout(() => {
        formSuccess.classList.add("visible");
        contactForm.reset();
        submitBtn.textContent = "Send Message";
        submitBtn.disabled = false;
        setTimeout(() => formSuccess.classList.remove("visible"), 5000);
      }, 1200);
    });
  }

  /* ---- SMOOTH SCROLL for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ---- INITIAL CALL ---- */
  onScroll();
})();
