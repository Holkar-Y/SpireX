const typingTexts = document.querySelectorAll(".typing-text");

const roles = [
    "Frontend Developer",
    "React Developer",
    "JavaScript Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];
    const text = isDeleting
        ? currentRole.substring(0, charIndex - 1)
        : currentRole.substring(0, charIndex + 1);

    typingTexts.forEach(element => {
        element.textContent = text;
    });
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    let speed = isDeleting ? 60 : 100;
    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        speed = 1200;
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeEffect, speed);
}
typeEffect();


const currentPage = window.location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});