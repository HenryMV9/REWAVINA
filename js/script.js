/* =========================================================
   REWAVINA
   Main Website JavaScript
========================================================= */

import "./common.js";
import "./donation.js";


/* =========================================================
   HERO SLIDESHOW
========================================================= */

const slides =
    document.querySelectorAll(".hero-slide");

const dots =
    document.querySelectorAll(".slide-dot");

const nextButton =
    document.getElementById("nextSlide");

const prevButton =
    document.getElementById("prevSlide");


let currentSlide = 0;

let slideshowTimer;


/* ---------------------------------------------------------
   SHOW SLIDE
--------------------------------------------------------- */

function showSlide(index) {

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    dots.forEach((dot) => {
        dot.classList.remove("active");
    });


    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;
}


/* ---------------------------------------------------------
   NEXT SLIDE
--------------------------------------------------------- */

function nextSlide() {

    let nextIndex =
        currentSlide + 1;

    if (nextIndex >= slides.length) {
        nextIndex = 0;
    }

    showSlide(nextIndex);
}


/* ---------------------------------------------------------
   PREVIOUS SLIDE
--------------------------------------------------------- */

function previousSlide() {

    let previousIndex =
        currentSlide - 1;

    if (previousIndex < 0) {
        previousIndex = slides.length - 1;
    }

    showSlide(previousIndex);
}


/* ---------------------------------------------------------
   START SLIDESHOW
--------------------------------------------------------- */

const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)");

function startSlideshow() {

    /* Never run two timers at once */

    clearInterval(slideshowTimer);


    /* Respect visitors who have asked for less movement */

    if (reducedMotion.matches) {
        return;
    }


    slideshowTimer = setInterval(() => {

        nextSlide();

    }, 5500);

}


/* ---------------------------------------------------------
   BUTTON CONTROLS
--------------------------------------------------------- */

if (nextButton) {

nextButton.addEventListener("click", () => {

    nextSlide();

    startSlideshow();

});

}


if (prevButton) {

prevButton.addEventListener("click", () => {

    previousSlide();

    startSlideshow();

});

}


/* ---------------------------------------------------------
   DOT CONTROLS
--------------------------------------------------------- */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        startSlideshow();

    });

});


/* Start slideshow */

startSlideshow();


/* =========================================================
   PAUSE SLIDESHOW WHEN TAB IS HIDDEN
========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (document.hidden) {

            clearInterval(slideshowTimer);

        } else {

            startSlideshow();

        }

    }
);
