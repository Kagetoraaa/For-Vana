// ===============================
// ELEMENT
// ===============================

const bird = document.getElementById("bird");
const letter = document.getElementById("letter");
const shadow = document.getElementById("shadow");
const clickText = document.getElementById("clickText");
const fadeLayer = document.getElementById("fadeLayer");
const particles = document.getElementById("particles");

let canClick = false;

// ===============================
// PARTICLES
// ===============================

function createParticles(){

    for(let i=0;i<35;i++){

        const p=document.createElement("div");

        p.className="particle";

        p.style.left=Math.random()*100+"vw";

        p.style.top=Math.random()*100+"vh";

        p.style.animationDelay=Math.random()*6+"s";

        p.style.animationDuration=(5+Math.random()*6)+"s";

        particles.appendChild(p);

    }

}

// ===============================
// WAIT
// ===============================

function wait(ms){

    return new Promise(resolve=>{

        setTimeout(resolve,ms);

    });

}

// ===============================
// BIRD ENTRANCE
// ===============================

async function birdEntrance(){

    bird.animate([

        {
            left:"-180px",
            top:"70%",
            transform:"scale(.2) rotate(-15deg)"
        },

        {
            left:"20%",
            top:"40%",
            transform:"scale(.5) rotate(-5deg)"
        },

        {
            left:"55%",
            top:"32%",
            transform:"scale(.9)"
        },

        {
            left:"50%",
            top:"48%",
            transform:"translate(-50%,-50%) scale(1)"
        }

    ],{

        duration:5000,

        easing:"cubic-bezier(.22,.61,.36,1)",

        fill:"forwards"

    });

    shadow.animate([

        {
            opacity:0,
            transform:"translateX(-50%) scale(.3)"
        },

        {
            opacity:.18,
            transform:"translateX(-50%) scale(1)"
        }

    ],{

        duration:5000,

        fill:"forwards"

    });

    await wait(5000);

}

// ===============================
// LETTER DROP
// ===============================

async function dropLetter(){

    letter.animate([

        {
            opacity:0,

            transform:
            "translate(-50%,-160%) rotate(-20deg) scale(.2)"
        },

        {
            opacity:1,

            transform:
            "translate(-50%,-50%) rotate(10deg) scale(1)"
        },

        {
            transform:
            "translate(-50%,-50%) rotate(-4deg)"
        },

        {
            transform:
            "translate(-50%,-50%) rotate(0)"
        }

    ],{

        duration:1300,

        easing:"ease-out",

        fill:"forwards"

    });

    await wait(1300);

    letter.style.opacity = "1";
letter.style.transform = "translate(-50%, -50%) scale(1)";

}

// ===============================
// READY
// ===============================

function showClick(){

    clickText.animate([

        {
            opacity:0,
            transform:"translateX(-50%) translateY(15px)"
        },

        {
            opacity:1,
            transform:"translateX(-50%) translateY(0)"
        }

    ],{

        duration:700,

        fill:"forwards"

    });

    canClick=true;

}

// ===============================
// CLICK LETTER
// ===============================

letter.addEventListener("click",async()=>{

    if(!canClick) return;

    canClick=false;

    clickText.style.opacity="0";

    bird.animate([

        {
            transform:"translate(-50%,-50%) scale(1)"
        },

        {
            transform:"translate(-50%,-180%) scale(.8)"
        },

        {
            transform:"translate(-50%,-350%) scale(.3)",
            opacity:0
        }

    ],{

        duration:1800,

        easing:"ease-in",

        fill:"forwards"

    });

    shadow.animate([

        {
            opacity:.18
        },

        {
            opacity:0
        }

    ],{

        duration:1200,

        fill:"forwards"

    });

    fadeLayer.classList.add("show");

    await wait(900);

    window.location.href="utama.html";

});

// ===============================
// START
// ===============================

(async()=>{

    createParticles();

    await birdEntrance();

    await wait(700);

    await dropLetter();

    showClick();

})();

const audio = document.getElementById("kicauan");

document.addEventListener("click", () => {

    audio.play();

}, { once: true });