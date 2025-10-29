let count=0
let value=document.querySelector("#value")
let add=document.querySelector("#add")
let down=document.querySelector("#down")
let reset=document.querySelector("#reset")

reset.addEventListener("click",function(){
    count=0
    value.textContent=count
    changeDisplay()
})
add.addEventListener("click",function(){
    count++
    value.textContent=count
    changeDisplay()
    
})
down.addEventListener("click", decrease)
function decrease(){
    count--
    value.textContent=count
    changeDisplay()
}
function changeDisplay(){
    value.style.color=count>0?"green":count<0?"red":"black"
    value.style.transform = "scale(1.2)";
  setTimeout(() => (value.style.transform = "scale(1)"), 100);
}
console.log(value,add,down)