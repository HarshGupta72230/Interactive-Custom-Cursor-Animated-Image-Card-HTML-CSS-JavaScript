let main = document.querySelector("main");
let dot = document.querySelector("#dot");
let box = document.querySelector(".box");
let head =document.querySelector("#head");
main.addEventListener("mousemove",(key) =>{
   dot.style.top = key.clientY + "px";
    dot.style.left = key.clientX + "px";
})

box.addEventListener("mouseenter",() =>{
  dot.style.scale = 2;
})

box.addEventListener("mouseleave",() =>{
  dot.style.scale = 1;
  
})



