const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        nav.style.background = "rgba(13,77,44,.95)";
        nav.style.backdropFilter = "blur(12px)";
        nav.style.position = "fixed";
        nav.style.top = "0";
        nav.style.left = "0";
        nav.style.width = "100%";
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    } else {

        nav.style.background = "transparent";
        nav.style.boxShadow = "none";

    }

});

const boton = document.querySelector(".top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        boton.style.opacity = "1";
        boton.style.visibility = "visible";

    } else {

        boton.style.opacity = "0";
        boton.style.visibility = "hidden";

    }

});

boton.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if (destino) {

            destino.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

const elementos = document.querySelectorAll(

".card,.lugar,.plato,.dato,.imagenes img"

);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{threshold:.2});

elementos.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(60px)";
el.style.transition=".8s";

observer.observe(el);

});

const datos=document.querySelectorAll(".dato h2");

datos.forEach(numero=>{

const texto=numero.innerText.replace(/\D/g,"");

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

const imagenes=document.querySelectorAll(".imagenes img");

const fondo=document.createElement("div");

fondo.style.position="fixed";
fondo.style.top="0";
fondo.style.left="0";
fondo.style.width="100%";
fondo.style.height="100%";
fondo.style.background="rgba(0,0,0,.92)";
fondo.style.display="none";
fondo.style.justifyContent="center";
fondo.style.alignItems="center";
fondo.style.zIndex="9999";

const foto=document.createElement("img");

foto.style.maxWidth="90%";
foto.style.maxHeight="90%";
foto.style.borderRadius="18px";

fondo.appendChild(foto);

document.body.appendChild(fondo);

imagenes.forEach(img=>{

img.onclick=()=>{

fondo.style.display="flex";

foto.src=img.src;

};

});

fondo.onclick=()=>{

fondo.style.display="none";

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
rgba(255,255,255,.45),
white 70%)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="white";

});

});

const lugares=[

"🌴 Plaza 24 de Septiembre",

"🦋 Biocentro Güembé",

"🌿 Parque Amboró",

"🏜️ Lomas de Arena",

"🌊 Río Piraí"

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

console.log("Bienvenido a Santa Cruz 🌴🇧🇴");

};