let hero = document.querySelector(".abcd");
window.addEventListener("mousemove" , function(value){
    hero.style.top = value.clientX + "px";
    hero.style.left = value.clientY + "px";
})