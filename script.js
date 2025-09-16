// Dossier India - Professional Hero Section JavaScript

document.addEventListener("DOMContentLoaded", function () {
  console.log("Dossier India website loaded successfully!");

  // Navbar scroll effect with better performance
  const navbar = document.querySelector(".navbar");
  let lastScrollTop = 0;
  let ticking = false;

  // Debug: Log initial navbar state
  console.log("Initial navbar classes:", navbar.className);
  console.log(
    "Initial navbar background:",
    window.getComputedStyle(navbar).backgroundColor
  );

  function updateNavbar() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    console.log("Scroll position:", scrollTop);

    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
      console.log("Added scrolled class");
    } else {
      navbar.classList.remove("scrolled");
      console.log("Removed scrolled class");
    }

    lastScrollTop = scrollTop;
    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestTick);

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Enhanced button hover effects
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Mobile menu auto-close functionality
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        navbarToggler.click();
      }
    });
  });

  // Parallax effect for hero section - REMOVED for better UX

  // Initialize client logos carousel with custom settings
  const clientCarousel = document.getElementById("clientLogosCarousel");
  if (clientCarousel) {
    // Auto-start carousel
    const carousel = new bootstrap.Carousel(clientCarousel, {
      interval: 3000,
      wrap: true,
      pause: false,
    });

    // Pause on hover
    clientCarousel.addEventListener("mouseenter", () => {
      carousel.pause();
    });

    clientCarousel.addEventListener("mouseleave", () => {
      carousel.cycle();
    });
  }

  // Add loading animation completion
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 2000);

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for fade-in animation
  document
    .querySelectorAll(".client-logo-text, .client-logo-img")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });

  // Enhanced CTA button functionality
  document.querySelectorAll(".btn-danger, .btn-light").forEach((button) => {
    button.addEventListener("click", function (e) {
      // Add ripple effect
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = x + "px";
      ripple.style.top = y + "px";
      ripple.classList.add("ripple");

      this.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add ripple effect styles dynamically
  const style = document.createElement("style");
  style.textContent = `
    .btn {
      position: relative;
      overflow: hidden;
    }
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.4);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }
    @keyframes ripple-animation {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // Preload hero background image for better performance
  const heroImg = new Image();
  heroImg.src =
    "https://source.unsplash.com/1600x900/?office,interior,workspace";
  heroImg.onload = () => {
    console.log("Hero background image preloaded");
  };

  // Scroll to Top Button Functionality
  const scrollToTopBtn = document.getElementById("scrollToTop");

  // Show/hide scroll to top button
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.add("show");
    } else {
      scrollToTopBtn.classList.remove("show");
    }
  });

  // Scroll to top functionality
  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});
