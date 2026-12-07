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
    "Game Developer",
    "Software Engineer",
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