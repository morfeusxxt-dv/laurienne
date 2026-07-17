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

    // 4. Contact form submission intercept & redirect to WhatsApp
    const contactForms = document.querySelectorAll(".contact-form-card form");
    contactForms.forEach(form => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputs = form.querySelectorAll("input");
            const name = inputs[0] ? inputs[0].value.trim() : "";
            const phone = inputs[1] ? inputs[1].value.trim() : "";
            const treatment = inputs[2] ? inputs[2].value.trim() : "";
            
            if (!name) {
                alert("Por favor, preencha o seu nome.");
                return;
            }
            
            let message = `Olá Dra. Lauriene, me chamo ${name}.`;
            if (phone) {
                message += ` Meu contato é ${phone}.`;
            }
            if (treatment) {
                message += ` Gostaria de agendar uma consulta sobre: ${treatment}.`;
            } else {
                message += ` Gostaria de agendar uma consulta.`;
            }
            
            const whatsappUrl = `https://wa.me/5561999142202?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, "_blank");
        });
    });
});

