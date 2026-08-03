window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>60){

nav.style.background="#111";

nav.style.position="fixed";

nav.style.width="100%";

nav.style.zIndex="1000";

}else{

nav.style.background="transparent";

nav.style.position="relative";

}

});