/* ==========================
   Scroll Reveal
========================== */

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(
".project-card,.skill-card,.status-card"
).forEach(el=>observer.observe(el));


/* ==========================
   Navbar Blur
========================== */

const nav=document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY>40){

        nav.style.background="rgba(255,255,255,.9)";
        nav.style.boxShadow="0 15px 40px rgba(0,0,0,.06)";

    }else{

        nav.style.background="rgba(255,255,255,.72)";
        nav.style.boxShadow="none";

    }

});


/* ==========================
   Mouse Glow
========================== */

const glow=document.createElement("div");

glow.style.position="fixed";
glow.style.width="420px";
glow.style.height="420px";
glow.style.borderRadius="50%";
glow.style.pointerEvents="none";
glow.style.background="radial-gradient(circle,rgba(90,140,255,.16),transparent 70%)";
glow.style.filter="blur(35px)";
glow.style.zIndex="-8";
glow.style.transition="transform .12s linear";

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

    glow.style.transform=
    `translate(${e.clientX-210}px,${e.clientY-210}px)`;

});


/* ==========================
   Card Hover
========================== */

document.querySelectorAll(".project-card,.skill-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=(x-rect.width/2)/18;

        const rotateX=-(y-rect.height/2)/18;

        card.style.transform=
        `perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="perspective(900px) rotateX(0) rotateY(0)";

    });

});


/* ==========================
   Smooth Anchor
========================== */

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/* ==========================
   Hero Typing Cursor
========================== */

const hero=document.querySelector(".hero h1");

setInterval(()=>{

hero.classList.toggle("cursor");

},600);


/* ==========================
   Floating Cards
========================== */

document.querySelectorAll(".status-card").forEach((card,index)=>{

let t=index*0.8;

function animate(){

t+=0.015;

card.style.transform=

`translateY(${Math.sin(t)*6}px)`;

requestAnimationFrame(animate);

}

animate();

});


/* ==========================
   Random Glow Pulse
========================== */

setInterval(()=>{

document.querySelectorAll(".glow").forEach(g=>{

g.style.opacity=.18+Math.random()*.18;

});

},1500);