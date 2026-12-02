
/* ==============================
   1. MOBILE NAVIGATION
============================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const menuIsOpen = navLinks.classList.contains("active");

        menuBtn.textContent = menuIsOpen ? "×" : "☰";

        menuBtn.setAttribute(
            "aria-expanded",
            menuIsOpen ? "true" : "false"
        );

    });

    // Close menu when a navigation link is selected

    const navigationItems = navLinks.querySelectorAll("a");

    navigationItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}

/* ==============================
   2. AUTOMATIC FOOTER YEAR
============================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

