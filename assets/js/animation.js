/*==================================================
    DREAMS AQUATIC
    Animation JavaScript
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    createBubble();

    animateFloatingCards();

    animateReflection();

    animateAurora();

    createMouseLight();

});


/*==========================================
    BUBBLE GENERATOR
==========================================*/

function createBubble(){

    const container = document.getElementById("bubble-container");

    if(!container) return;

    setInterval(()=>{

        const bubble = document.createElement("div");

        bubble.className="bubble";

        const size = Math.random()*18+8;

        bubble.style.width=size+"px";
        bubble.style.height=size+"px";

        bubble.style.left=Math.random()*100+"vw";

        bubble.style.animationDuration=

            Math.random()*6+6+"s";

        bubble.style.opacity=

            Math.random()*0.5+.2;

        container.appendChild(bubble);

        setTimeout(()=>{

            bubble.remove();

        },12000);

    },350);

}


/*==========================================
    FLOATING INFO CARD
==========================================*/

function animateFloatingCards(){

    gsap.to(".top-card",{

        y:-15,

        duration:2,

        repeat:-1,

        yoyo:true,

        ease:"power1.inOut"

    });

    gsap.to(".bottom-card",{

        y:15,

        duration:2.4,

        repeat:-1,

        yoyo:true,

        ease:"power1.inOut"

    });

}


/*==========================================
    WATER REFLECTION
==========================================*/

function animateReflection(){

    gsap.to(".reflection",{

        x:120,

        duration:5,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });

}


/*==========================================
    AURORA BACKGROUND
==========================================*/

function animateAurora(){

    gsap.to(".aurora-bg",{

        x:120,

        y:-80,

        duration:14,

        repeat:-1,

        yoyo:true,

        ease:"sine.inOut"

    });

}


/*==========================================
    CURSOR LIGHT
==========================================*/

function createMouseLight(){

    const light = document.querySelector(".cursor-light");

    if(!light) return;

    window.addEventListener("mousemove",(e)=>{

        gsap.to(light,{

            x:e.clientX,

            y:e.clientY,

            duration:.2,

            ease:"power2.out"

        });

    });

}