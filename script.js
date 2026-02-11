// Shooting stars
setInterval(()=>{
const star=document.createElement("div");
star.className="star";
star.style.left=Math.random()*100+"vw";
star.style.top=Math.random()*50+"vh";
document.body.appendChild(star);
setTimeout(()=>star.remove(),3000);
},800);

// Rose petals
setInterval(()=>{
const petal=document.createElement("div");
petal.className="petal";
petal.style.left=Math.random()*100+"vw";
document.body.appendChild(petal);
setTimeout(()=>petal.remove(),6000);
},500);

// Typing animation
function typeWriter(text, elementId, speed=50){
let i=0;
const el=document.getElementById(elementId);
el.innerHTML="";
function typing(){
if(i<text.length){
el.innerHTML+=text.charAt(i);
i++;
setTimeout(typing,speed);
}
}
typing();
}
