const formulario = document.getElementById("tourForm");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const fecha = document.getElementById("fecha");
const mensaje = document.getElementById("mensaje");

const hoy = new Date().toISOString().split("T")[0];

fecha.min = hoy;

const contador = document.createElement("small");

contador.style.display = "block";
contador.style.marginTop = "8px";
contador.style.color = "#666";

mensaje.parentNode.appendChild(contador);

mensaje.addEventListener("input", () => {

contador.innerHTML =

mensaje.value.length + " / 500 caracteres";

});

document.querySelectorAll("input, select, textarea").forEach(campo=>{

campo.addEventListener("focus",()=>{

campo.style.transform="scale(1.02)";

});

campo.addEventListener("blur",()=>{

campo.style.transform="scale(1)";

});

});

function correoValido(email){

return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

function telefonoValido(numero){

return /^[0-9]{7,15}$/.test(numero);

}

formulario.addEventListener("submit",(e)=>{

if(nombre.value.trim().length<3){

alert("Ingresa un nombre válido.");

nombre.focus();

e.preventDefault();

return;

}

if(!correoValido(correo.value)){

alert("Correo electrónico inválido.");

correo.focus();

e.preventDefault();

return;

}

if(!telefonoValido(telefono.value)){

alert("Ingresa un número de teléfono válido.");

telefono.focus();

e.preventDefault();

return;

}

if(fecha.value==""){

alert("Selecciona la fecha del viaje.");

fecha.focus();

e.preventDefault();

return;

}

if(mensaje.value.trim().length<10){

alert("Describe un poco más tu solicitud.");

mensaje.focus();

e.preventDefault();

return;

}

const confirmar = confirm(

"¿Deseas enviar esta solicitud turística?"

);

if(!confirmar){

e.preventDefault();

return;

}

const boton = formulario.querySelector("button");

boton.innerHTML="Enviando...";

});

const elementos=document.querySelectorAll(

".informacion,.formulario"

);

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.2});

elementos.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(50px)";

el.style.transition=".8s";

observer.observe(el);

});

console.log("Formulario turístico cargado correctamente 🇧🇴");