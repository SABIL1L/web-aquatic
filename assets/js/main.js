/*==================================================
    DREAMS AQUATIC
    Main JavaScript
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initSmoothScroll();

    initNavbar();

    initScrollProgress();

    initRevealAnimation();

    initParallax();

    initRippleEffect();

    initMobileMenu();

});


/*==========================================
    SMOOTH SCROLL
==========================================*/

function initSmoothScroll() {

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                const target = document.querySelector(
                    this.getAttribute("href")
                );

                if (!target) return;

                e.preventDefault();

                window.scrollTo({

                    top: target.offsetTop - 80,

                    behavior: "smooth"

                });

            });

        });

}


/*==========================================
    NAVBAR
==========================================*/

function initNavbar() {

    const header = document.getElementById("header");

    const links = document.querySelectorAll(".nav-menu a");

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            const height = section.offsetHeight;

            if (window.scrollY >= top &&
                window.scrollY < top + height) {

                current = section.getAttribute("id");

            }

        });

        links.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

}


/*==========================================
    SCROLL PROGRESS BAR
==========================================*/

function initScrollProgress() {

    const progress = document.querySelector(".progress-bar");

    if (!progress) return;

    window.addEventListener("scroll", () => {

        const total =

            document.documentElement.scrollHeight -

            window.innerHeight;

        const percent =

            (window.scrollY / total) * 100;

        progress.style.width = percent + "%";

    });

}


/*==========================================
    REVEAL ANIMATION
==========================================*/

function initRevealAnimation() {

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    document.querySelectorAll(

        ".section-title," +
        ".about-wrapper," +
        ".product-card," +
        ".feature-box," +
        ".stat-card," +
        ".contact-card," +
        ".dimension-item"

    ).forEach(item => {

        item.classList.add("hidden");

        observer.observe(item);

    });

}


/*==========================================
    HERO PARALLAX
==========================================*/

function initParallax() {

    const heroImage =

        document.querySelector(".hero-visual");

    if (!heroImage) return;

    window.addEventListener("mousemove", e => {

        const x =

            (window.innerWidth / 2 - e.clientX) / 45;

        const y =

            (window.innerHeight / 2 - e.clientY) / 45;

        heroImage.style.transform =

            `translate(${x}px,${y}px)`;

    });

}


/*==========================================
    RIPPLE BUTTON
==========================================*/

function initRippleEffect() {

    document.querySelectorAll(

        ".btn,.product-btn"

    ).forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple =

                document.createElement("span");

            ripple.className = "ripple";

            const rect =

                this.getBoundingClientRect();

            ripple.style.left =

                e.clientX - rect.left + "px";

            ripple.style.top =

                e.clientY - rect.top + "px";

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

}

/*==========================================
    MOBILE MENU
==========================================*/

function initMobileMenu(){

    const toggle=document.querySelector(".menu-toggle");

    const menu=document.querySelector(".nav-menu");

    if(!toggle || !menu) return;

    toggle.addEventListener("click",()=>{

        menu.classList.toggle("active");

    });

    document.querySelectorAll(".nav-menu a").forEach(link=>{

        link.addEventListener("click",()=>{

            menu.classList.remove("active");

        });

    });

}