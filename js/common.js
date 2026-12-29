/* =========================================================
   REWAVINA — SHARED BY EVERY PAGE
   Navigation, social links and footer year
========================================================= */

import { SOCIAL_LINKS } from "./config.js";


/* =========================================================
   MOBILE MENU
========================================================= */

const navbar =
    document.querySelector(".navbar");

const mobileMenuToggle =
    document.getElementById("mobileMenuToggle");

const mobileMenu =
    document.getElementById("mobileMenu");


function setMenuOpen(isOpen) {

    mobileMenu.classList.toggle("active", isOpen);

    navbar.classList.toggle("menu-open", isOpen);

    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));

    mobileMenuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

}


if (navbar && mobileMenuToggle && mobileMenu) {

    const isMenuOpen = () =>
        mobileMenu.classList.contains("active");


    mobileMenuToggle.addEventListener("click", () => {
        setMenuOpen(!isMenuOpen());
    });


    /* Close after choosing a link */

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });


    /* Close with the Escape key */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape" && isMenuOpen()) {

            setMenuOpen(false);

            mobileMenuToggle.focus();

        }

    });


    /* Close when tapping outside the menu */

    document.addEventListener("click", (event) => {

        if (
            isMenuOpen() &&
            !mobileMenu.contains(event.target) &&
            !navbar.contains(event.target)
        ) {
            setMenuOpen(false);
        }

    });


    /* Close if the screen grows to the desktop navigation */

    window.matchMedia("(min-width: 761px)")
        .addEventListener("change", (event) => {

            if (event.matches) {
                setMenuOpen(false);
            }

        });

}


/* =========================================================
   NAVBAR LEGIBILITY

   The navbar itself always stays transparent. Its white links
   and menu button are only readable on the dark page banner,
   so once the banner has scrolled away they switch to the
   colours defined under ".navbar.past-banner" in style.css.
========================================================= */

const pageBanner =
    document.querySelector("main > section");

if (navbar && pageBanner && "IntersectionObserver" in window) {

    new IntersectionObserver(
        ([entry]) => {
            navbar.classList.toggle(
                "past-banner",
                !entry.isIntersecting
            );
        },
        { rootMargin: `-${navbar.offsetHeight}px 0px 0px 0px` }
    ).observe(pageBanner);

}


/* =========================================================
   SOCIAL LINKS
========================================================= */

document.querySelectorAll("[data-social]").forEach((link) => {

    const url = SOCIAL_LINKS[link.dataset.social];

    if (!url) {
        return;
    }

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.removeAttribute("role");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");

});


/* =========================================================
   CURRENT YEAR
========================================================= */

const currentYear =
    document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
