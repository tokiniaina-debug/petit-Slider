const img = document.querySelectorAll("img")
const btn = document.querySelectorAll("button")
btn.forEach(btn =>  btn.addEventListener("click",handleClick))
let i = 0
function handleClick(e){
    e.stopPropagation()
    img[i].classList.remove("active")
    console.log(e.target.getAttribute("data-action"));
    i+= Number(e.target.getAttribute("data-action"))
if (i < 0 ) {
    i = img.length - 1
}
else if(i>img.length - 1){
    i = 0
}
img[i].classList.add("active")
}