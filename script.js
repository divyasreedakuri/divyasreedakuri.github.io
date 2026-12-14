document.addEventListener("DOMContentLoaded", () => {
    // 1. Highlight active navigation link while scrolling
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    const highlightNav = () => {
        let currentSection = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.style.color = "";
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.style.color = "#60a5fa";
            }
        });
    };

    window.addEventListener("scroll", highlightNav);

    // 2. Smooth fade-in reveal for sections and project cards
    const revealElements = document.querySelectorAll("section, .project-card");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });

    // 3. One-click copy email with visual confirmation
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) {
        emailLink.addEventListener("click", (e) => {
            const emailText = emailLink.textContent.trim();
            if (navigator.clipboard && emailText.includes("@")) {
                navigator.clipboard.writeText(emailText);
                const originalText = emailLink.textContent;
                emailLink.textContent = `${originalText} (Copied!)`;
                setTimeout(() => {
                    emailLink.textContent = originalText;
                }, 2000);
            }
        });
    }
});
