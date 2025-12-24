
// Active Navbar on Scroll 
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop &&
            pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// Download CV Button 
const downloadBtn = document.querySelector(".download");

// ===== Scroll Reveal Effect (Repeat) =====
window.addEventListener("scroll", revealOnScroll);

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;
    const elementVisible = 120;

    reveals.forEach(section => {
        const elementTop = section.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            section.classList.add("active");
        } else {
            section.classList.remove("active");
        }
    });
}

// run once when page loads
revealOnScroll();

