/* =========================================
   CROPWISE - MAIN JAVASCRIPT
   Complete Homepage Functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. LUCIDE ICONS

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();


    // 2. LOADING SCREEN - FIXED

    const loader = document.getElementById("loader");

    function hideLoader() {
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            loader.style.pointerEvents = "none";

            setTimeout(function () {
                loader.style.display = "none";
            }, 400);
        }
    }

    // Hide when page loads
    window.addEventListener("load", hideLoader);

    // Safety fallback
    setTimeout(hideLoader, 2500);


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


    // 4. MOBILE NAVIGATION - FIXED

    const menuToggle = document.getElementById("menuToggle");

    // Your HTML uses navMenu, not navbar.
    const navbar = document.getElementById("navMenu");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            navbar.classList.toggle("active");

            const isOpen = navbar.classList.contains("active");

            menuToggle.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

            initializeIcons();

        });

        // Close menu after selecting a link

        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("active");

                menuToggle.innerHTML =
                    '<i data-lucide="menu"></i>';

                menuToggle.setAttribute("aria-label", "Open menu");

                initializeIcons();

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navbar.classList.remove("active");

                menuToggle.innerHTML =
                    '<i data-lucide="menu"></i>';

                menuToggle.setAttribute("aria-label", "Open menu");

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

            counter.textContent = Math.floor(progress * target);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }

        }

        requestAnimationFrame(updateCounter);

    }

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

    const navLinks = document.querySelectorAll(".nav-menu a");

    function updateActiveNavigation() {

        const currentPosition = window.scrollY + 150;

        navLinks.forEach(function (link) {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const section = document.querySelector(targetId);

            if (!section) return;

            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            if (
                currentPosition >= top &&
                currentPosition < bottom
            ) {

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


    // 8. WELCOME MESSAGE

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
