/*==================================================
AmirDev Portfolio
script.js
==================================================*/

"use strict";

/*==================================================
DOM ELEMENTS
==================================================*/

const header = document.getElementById("header");

const menuBtn = document.querySelector(".menu-btn");

const navMenu = document.querySelector(".nav-menu");

const navLinks = document.querySelectorAll(".nav-menu a");

const backToTop = document.getElementById("backToTop");

const loader = document.getElementById("loader");

const scrollProgress = document.getElementById("scroll-progress");

const revealElements = document.querySelectorAll(".reveal");

/*==================================================
WINDOW LOAD
==================================================*/

window.addEventListener("load", () => {

    if (!loader) return;

    setTimeout(() => {

        loader.classList.add("hide");

    }, 500);

});

/*==================================================
STICKY HEADER
==================================================*/

function handleHeader() {

    if (!header) return;

    if (window.scrollY > 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

/*==================================================
SCROLL PROGRESS BAR
==================================================*/

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (scrollTop / documentHeight) * 100;

    scrollProgress.style.width =
        `${progress}%`;

}

/*==================================================
BACK TO TOP
==================================================*/

function toggleBackToTop() {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}

backToTop?.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*==================================================
WINDOW SCROLL
==================================================*/

window.addEventListener("scroll", () => {

    handleHeader();

    updateScrollProgress();

    toggleBackToTop();

});

/*==================================================
INITIAL RUN
==================================================*/

handleHeader();

updateScrollProgress();

toggleBackToTop();
/*==================================================
MOBILE MENU
==================================================*/

function toggleMenu() {

    if (!menuBtn || !navMenu) return;

    navMenu.classList.toggle("active");

    menuBtn.classList.toggle("active");

    document.body.classList.toggle("menu-open");

}

menuBtn?.addEventListener("click", toggleMenu);

/*==================================================
CLOSE MENU WHEN CLICKING A LINK
==================================================*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu?.classList.remove("active");

        menuBtn?.classList.remove("active");

        document.body.classList.remove("menu-open");

    });

});

/*==================================================
CLOSE MENU WHEN CLICKING OUTSIDE
==================================================*/

document.addEventListener("click", (event) => {

    if (!navMenu || !menuBtn) return;

    const isInsideMenu = navMenu.contains(event.target);

    const isMenuButton = menuBtn.contains(event.target);

    if (
        navMenu.classList.contains("active") &&
        !isInsideMenu &&
        !isMenuButton
    ) {

        navMenu.classList.remove("active");

        menuBtn.classList.remove("active");

        document.body.classList.remove("menu-open");

    }

});

/*==================================================
ACTIVE NAVIGATION
==================================================*/

const sections = document.querySelectorAll("section[id]");

function updateActiveLink() {

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        const sectionId = section.getAttribute("id");

        const navLink = document.querySelector(
            `.nav-menu a[href="#${sectionId}"]`
        );

        if (!navLink) return;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLink.classList.add("active");

        } else {

            navLink.classList.remove("active");

        }

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();

/*==================================================
SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        e.preventDefault();

        const headerHeight =
            header?.offsetHeight || 80;

        const targetPosition =
            target.offsetTop - headerHeight;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});
/*==================================================
REVEAL ANIMATION
==================================================*/

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

observer.unobserve(entry.target);

}

});

},

{

threshold:.15,

rootMargin:"0px 0px -60px 0px"

}

);

revealElements.forEach(element=>{

observer.observe(element);

});

/*==================================================
HERO ENTRANCE ANIMATION
==================================================*/

window.addEventListener("load",()=>{

document
.querySelector(".hero-content")
?.classList.add("fade-up");

document
.querySelector(".hero-image")
?.classList.add("fade-right");

});

/*==================================================
UTILITY FUNCTIONS
==================================================*/

function debounce(callback,delay=100){

let timeout;

return(...args)=>{

clearTimeout(timeout);

timeout=setTimeout(()=>{

callback(...args);

},delay);

};

}

/*==================================================
WINDOW RESIZE
==================================================*/

window.addEventListener(

"resize",

debounce(()=>{

updateActiveLink();

updateScrollProgress();

})

);

/*==================================================
ESC KEY CLOSE MOBILE MENU
==================================================*/

document.addEventListener("keydown",(e)=>{

if(e.key!=="Escape") return;

navMenu?.classList.remove("active");

menuBtn?.classList.remove("active");

document.body.classList.remove("menu-open");

});

/*==================================================
IMAGE PLACEHOLDERS
==================================================*/

document.querySelectorAll("img").forEach(img=>{

img.addEventListener("error",()=>{

img.style.opacity=".35";

img.style.objectFit="contain";

});

});

/*==================================================
DISABLE EMPTY LINKS
==================================================*/

document.querySelectorAll('a[href="#"]').forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

});

});

/*==================================================
COPYRIGHT YEAR
(اگر بعداً span با id="year" اضافه کردی)
==================================================*/

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

handleHeader();

updateScrollProgress();

toggleBackToTop();

updateActiveLink();

});

/*==================================================
END OF SCRIPT
==================================================*/
