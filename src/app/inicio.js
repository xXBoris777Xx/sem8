// Animación al aparecer en scroll
const elements = document.querySelectorAll(".fade-in");

function checkElements() {
    elements.forEach(el => {
        const rect = el.getBoundingClientRect().top;
        if (rect < window.innerHeight - 80) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", checkElements);
checkElements();
