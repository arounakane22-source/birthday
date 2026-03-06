function lancerSurprise(){

document.getElementById("musique").play();

alert("Joyeux anniversaire Natty ❤️");

}
function createHeart(){

let heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left = Math.random() * 100 + "vw";

heart.style.animationDuration = Math.random() * 3 + 2 + "s";

document.body.appendChild(heart);

setTimeout(function(){
heart.remove();
},5000);

}

setInterval(createHeart,300);