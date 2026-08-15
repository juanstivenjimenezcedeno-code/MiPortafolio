const btnColor = document.querySelector(".btn");
const bodyColor = document.querySelector("body");

const colores = ["green", "blue", "red", "orange", "yelow", "violet"];
let count = 0;

bodyColor.style.background = "pink";
btnColor.addEventListener("click", cambiarcolor);

function cambiarcolor (){
    console.log("si cambia de color ");
    const color = parseInt(Math.random()*colores.length);
    bodyColor.style.background = colores[color];
    count++;    
}
