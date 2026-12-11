/* =========================================
CROPWISE - MAIN JAVASCRIPT
Homepage Interactive Functions
========================================= */

document.addEventListener("DOMContentLoaded", function () {

// 1. INITIALIZE LUCIDE ICONS

function initializeIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

initializeIcons();


// 2. LOADING SCREEN

const loader = document.getElementById("loader");

window.addEventListener("load", function () {
    setTimeout(function () {
        if (loader) {
            loader.classList.add("hidden");
        }
    }, 700);
});

// Safety fallback
setTimeout(function () {
    if (loader) {
        loader.classList.add("hidden");
    }
}, 2500);


// 3. DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("cropwise-theme");

if (savedTheme === "dark") {
    body.classList.add("dark-mode");
}

function updateThemeIcon() {
    if (!themeToggle) return;

    const isDark = body.classList.contains("dark-mode");

    themeToggle.innerHTML = isDark
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    initializeIcons();
}

updateThemeIcon();

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        body.classList.toggle("dark-mode");

        const currentTheme = body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        localStorage.setItem("cropwise-theme", currentTheme);

        updateThemeIcon();

    });

}


// 4. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        initializeIcons();

    });

    // Close menu after clicking a navigation link

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            menuToggle.innerHTML = '<i data-lucide="menu"></i>';

            initializeIcons();

        });

    });

    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navbar.classList.remove("show");

            menuToggle.innerHTML = '<i data-lucide="menu"></i>';

            initializeIcons();

        }

    });

}


// 5. ANIMATED STATISTICS

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    const target = Number(counter.getAttribute("data-target"));

    if (!Number.isFinite(target)) return;

    const duration = 1200;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const value = Math.floor(progress * target);

        counter.textContent = value;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }

    }

    requestAnimationFrame(updateCounter);

}

// Animate counters when visible

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        observer.observe(counter);
    });

} else {

    counters.forEach(animateCounter);

}


// 6. ACTIVE NAVIGATION

const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    const currentSection = window.scrollY + 150;

    navLinks.forEach(function (link) {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) return;

        const section = document.querySelector(targetId);

        if (!section) return;

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (currentSection >= top && currentSection < bottom) {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


// 7. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 8. WELCOME MESSAGE IN CONSOLE

console.log(
    "%c🌱 CROPWISE",
    "color:#20a66a;font-size:28px;font-weight:bold;"
);

console.log(
    "Smart Agriculture & Crop Intelligence Platform"
);

console.log(
    "Empowering Farmers with Data-Driven Decisions."
);

});
