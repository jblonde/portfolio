particlesJS("particles-js", {

    particles: {

        number: {
            value: 100
        },

        color: {
            value: "#00ffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        move: {
            enable: true,
            speed: 2
        }

    }

});

const textos = [
    "Full Stack Developer",
    "AI Enthusiast",
    "Gamer Developer",
    "Software Engineering",
    "Technology Creator"
];

let textoActual = 0;
let letraActual = 0;

const elemento = document.getElementById("typing");

function escribir() {

    if (letraActual < textos[textoActual].length) {

        elemento.textContent += textos[textoActual].charAt(letraActual);

        letraActual++;

        setTimeout(escribir, 80);

    } else {

        setTimeout(borrar, 1500);

    }

}

function borrar() {

    if (elemento.textContent.length > 0) {

        elemento.textContent =
            elemento.textContent.slice(0, -1);

        setTimeout(borrar, 40);

    } else {

        textoActual++;

        if (textoActual >= textos.length) {
            textoActual = 0;
        }

        letraActual = 0;

        setTimeout(escribir, 300);

    }

}

escribir();
const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {

    const target = +counter.getAttribute("data-target");

    let value = 0;

    const increment = target / 100;

    const updateCounter = () => {

        if(value < target){

            value += increment;

            counter.innerText = Math.ceil(value);

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

};

const counterObserver = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            startCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

},
{
    threshold: 0.5
}

);

counters.forEach(counter => {

    counterObserver.observe(counter);

});


const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});
const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},
{
    threshold:0.2
}

);

document
.querySelectorAll(".about-container")
.forEach(el => observer.observe(el));