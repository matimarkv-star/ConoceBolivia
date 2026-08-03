const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

nav.style.background="rgba(15,23,42,.95)";
nav.style.backdropFilter="blur(12px)";
nav.style.position="fixed";
nav.style.top="0";
nav.style.left="0";
nav.style.width="100%";
nav.style.boxShadow="0 10px 30px rgba(0,0,0,.2)";

}else{

nav.style.background="transparent";
nav.style.boxShadow="none";

}

});

const boton=document.querySelector(".top");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

boton.style.opacity="1";
boton.style.visibility="visible";

}else{

boton.style.opacity="0";
boton.style.visibility="hidden";

}

});

boton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const destino=document.querySelector(this.getAttribute("href"));

if(destino){

destino.scrollIntoView({

behavior:"smooth"

});

}

});

});

const elementos=document.querySelectorAll(

".card,.lugar,.plato,.dato,.imagenes img"

);

const aparecer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

elementos.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(60px)";
el.style.transition=".8s";

aparecer.observe(el);

});

const numeros=document.querySelectorAll(".dato h2");

numeros.forEach(numero=>{

const texto=numero.innerText.replace(/\D/g,'');

const valor=parseInt(texto);

if(!isNaN(valor)){

let contador=0;

const intervalo=setInterval(()=>{

contador+=Math.ceil(valor/60);

if(contador>=valor){

contador=valor;

clearInterval(intervalo);

}

numero.innerText=numero.innerText.replace(/[0-9]+/,contador);

},40);

}

});

const fotos=document.querySelectorAll(".imagenes img");

const light=document.createElement("div");

light.style.position="fixed";
light.style.top="0";
light.style.left="0";
light.style.width="100%";
light.style.height="100%";
light.style.background="rgba(0,0,0,.92)";
light.style.display="none";
light.style.justifyContent="center";
light.style.alignItems="center";
light.style.zIndex="9999";

const imagen=document.createElement("img");

imagen.style.maxWidth="90%";
imagen.style.maxHeight="90%";
imagen.style.borderRadius="15px";

light.appendChild(imagen);

document.body.appendChild(light);

fotos.forEach(foto=>{

foto.onclick=()=>{

light.style.display="flex";

imagen.src=foto.src;

}

});

light.onclick=()=>{

light.style.display="none";

};

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

let y=window.scrollY;

hero.style.backgroundPosition="center "+(y*0.45)+"px";

});

document.querySelectorAll(".btn-principal,.btn-secundario").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});

document.querySelectorAll(".card,.lugar,.plato").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

card.style.background=

`radial-gradient(circle at ${x}px ${y}px,
rgba(255,255,255,.5),
white 70%)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="white";

});

});

const lugares=[

"🏔️ Illimani",

"🚡 Mi Teleférico",

"🌙 Valle de la Luna",

"🏛️ Plaza Murillo",

"🏺 Tiwanaku"

];

let indice=0;

setInterval(()=>{

document.title=lugares[indice]+" | Conoce Bolivia";

indice++;

if(indice>=lugares.length){

indice=0;

}

},3500);

window.onload=()=>{

console.log("Bienvenido a La Paz 🇧🇴");

};