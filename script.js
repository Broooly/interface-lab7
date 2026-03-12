const left = document.querySelector(".left");
const right = document.querySelector(".right");

document.addEventListener("mousemove", (e)=>{

let position = e.clientX / window.innerWidth * 100;

left.style.width = position + "%";
right.style.width = (100 - position) + "%";

});