const btnLeft = document.querySelector(".btn-left");
const btnRight = document.querySelector(".btn-right");
const botones = document.querySelector(".btn");
const imagenes = document.querySelector(".imagenes");

let imgMuestra = ["imagen1", "imagen2", "imagen3", "imagen4"];

let contador = 0;

btnLeft.addEventListener("click", () => {
    izquierda();
    reiniciarIntervalo();
});
btnRight.addEventListener("click", () => {
    derecha();
    reiniciarIntervalo();
});

function derecha() {
    contador++;
    if (contador > imgMuestra.length - 1) {
        contador = 0;
    }

    imagenes.style.background = `url("css/img/${imgMuestra[contador]}.jpg")`;
}

function izquierda() {
    contador--;
    if (contador < 0) {
        contador = imgMuestra.length - 1;
    }

    imagenes.style.background = `url("css/img/${imgMuestra[contador]}.jpg")`;
}

let intervalo = setInterval(derecha, 3000);

function reiniciarIntervalo() {
    clearInterval(intervalo);
    intervalo = setInterval(derecha, 3000);
}
