
// CHRISTLAND CHRISTIAN CENTRE
// MAIN WEBSITE JAVASCRIPT

// Mobile navigation
function toggleMenu() {
    const nav = document.getElementById("navigation");
    const button = document.querySelector(".menu-toggle");

    if (!nav) return;

    const isOpen = nav.classList.toggle("open");

    if (button) {
        button.setAttribute("aria-expanded", isOpen);
    }
}

function closeMenu() {
    const nav = document.getElementById("navigation");
    const button = document.querySelector(".menu-toggle");

    if (nav) {
        nav.classList.remove("open");
    }

    if (button) {
        button.setAttribute("aria-expanded", "false");
    }
}

// Automatically highlight the current page
function setActiveNavigation() {
    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    document.querySelectorAll(".main-nav a").forEach(link => {
        const linkPage = link.getAttribute("href")
            .split("/")
            .pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

        link.addEventListener("click", closeMenu);
    });
}

// Website initialisation
document.addEventListener("DOMContentLoaded", () => {

    // Automatically update copyright year
    document.querySelectorAll(".copyright-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Set active navigation link
    setActiveNavigation();

});
