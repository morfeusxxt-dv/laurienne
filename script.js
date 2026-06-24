document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sticky Navigation Header Background
    const header = document.getElementById("main-header");
    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        });
    }

    // 2. Mobile Hamburger Menu Drawer Toggler
    const menuToggleBtn = document.getElementById("hamburger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    
    if (menuToggleBtn && mobileMenu) {
        menuToggleBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("open");
        });
    }

    // Close mobile menu when clicking nav links
    const navLinksList = document.querySelectorAll(".mobile-nav a");
    navLinksList.forEach(link => {
        link.addEventListener("click", () => {
            if (mobileMenu) mobileMenu.classList.remove("open");
        });
    });

    // 3. Scroll-reveal entrance animation using Intersection Observer
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
});
