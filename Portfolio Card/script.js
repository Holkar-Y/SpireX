const role = document.querySelector(".role");

const roles = [
    "Frontend Developer",
    "React.js Developer",
    "JavaScript Developer"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        role.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        role.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1500;
        isDeleting = true;
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();