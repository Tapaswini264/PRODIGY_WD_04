// Navbar background change on scroll
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#0f172a";
        header.style.transition = "0.4s";
    } else {
        header.style.background = "#111827";
    }

});

// Smooth animation for sections
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 1s ease";

    observer.observe(section);

});

// Button click message
const btn = document.querySelector(".btn");

btn.addEventListener("click", () => {
    console.log("Welcome to my portfolio!");
});